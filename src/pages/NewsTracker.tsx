import { useState, useEffect } from 'react';
import { supabase, isConfigured } from '../lib/supabase';
import { Newspaper, Search, Star, ExternalLink, Filter, TrendingUp } from 'lucide-react';

interface Article {
    id: string;
    title: string;
    description: string;
    link: string;
    source: string;
    keyword: string;
    relevance_score: number;
    featured_image: string;
    published_at: string;
    is_favorited: boolean;
    is_read: boolean;
}

const MOCK_ARTICLES: Article[] = [
    {
        id: '1', title: 'The Future of AI Agents', description: 'How autonomous agents are changing dev workflows.',
        link: '#', source: 'TechCrunch', keyword: 'AI', relevance_score: 95,
        featured_image: '', published_at: new Date().toISOString(), is_favorited: true, is_read: false
    },
    {
        id: '2', title: 'Market Trends 2025', description: 'What to expect in the next fiscal year.',
        link: '#', source: 'Bloomberg', keyword: 'Finance', relevance_score: 70,
        featured_image: '', published_at: new Date().toISOString(), is_favorited: false, is_read: false
    }
];

export default function NewsTracker() {
    const [articles, setArticles] = useState<Article[]>([]);
    const [filter, setFilter] = useState<'all' | 'favorites' | 'unread'>('all');
    const [search, setSearch] = useState('');
    const [keywords, setKeywords] = useState<{ keyword: string, count: number }[]>([]);

    useEffect(() => {
        fetchArticles();
        fetchKeywords();

        if (isConfigured) {
            const sub = supabase
                .channel('news_updates')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'news_articles' }, () => {
                    fetchArticles();
                    fetchKeywords();
                })
                .subscribe();
            return () => { sub.unsubscribe(); }
        }
    }, []);

    const fetchArticles = async () => {
        if (!isConfigured) {
            setArticles(MOCK_ARTICLES);
            return;
        }
        const { data } = await supabase
            .from('news_articles')
            .select('*')
            .order('tracked_at', { ascending: false })
            .limit(100);

        if (data) setArticles(data);
    };

    const fetchKeywords = async () => {
        if (!isConfigured) {
            setKeywords([{ keyword: 'AI', count: 12 }, { keyword: 'Finance', count: 5 }]);
            return;
        }
        const { data } = await supabase
            .from('news_articles')
            .select('keyword');

        if (data) {
            const counts: Record<string, number> = {};
            data.forEach(item => {
                counts[item.keyword] = (counts[item.keyword] || 0) + 1;
            });
            setKeywords(Object.entries(counts).map(([k, v]) => ({ keyword: k, count: v })).sort((a, b) => b.count - a.count));
        }
    };

    const toggleFavorite = async (id: string, current: boolean) => {
        await supabase.from('news_articles').update({ is_favorited: !current }).eq('id', id);
        setArticles(articles.map(a => a.id === id ? { ...a, is_favorited: !current } : a));
    };

    const markAsRead = async (id: string) => {
        await supabase.from('news_articles').update({ is_read: true }).eq('id', id);
        setArticles(articles.map(a => a.id === id ? { ...a, is_read: true } : a));
    };

    const filteredArticles = articles.filter(article => {
        const matchesSearch = article.title.toLowerCase().includes(search.toLowerCase()) ||
            article.description?.toLowerCase().includes(search.toLowerCase());
        if (!matchesSearch) return false;

        if (filter === 'favorites') return article.is_favorited;
        if (filter === 'unread') return !article.is_read;
        return true;
    });

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 rounded-xl">
                            <Newspaper className="w-8 h-8 text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">News Tracker</h1>
                            <p className="text-gray-500">Stay informed on topics that matter</p>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        {(['all', 'favorites', 'unread'] as const).map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-lg font-medium capitalize transition-all ${filter === f ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search articles..."
                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        />
                    </div>

                    <div className="space-y-4">
                        {filteredArticles.map(article => (
                            <div
                                key={article.id}
                                className={`bg-white p-6 rounded-xl border border-gray-200 transition-all hover:shadow-md ${!article.is_read ? 'border-l-4 border-l-blue-500' : ''}`}
                            >
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg uppercase tracking-wider">
                                                {article.source}
                                            </span>
                                            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-lg">
                                                #{article.keyword}
                                            </span>
                                            {article.relevance_score >= 80 && (
                                                <span className="px-2 py-1 bg-green-50 text-green-600 text-xs font-medium rounded-lg flex items-center gap-1">
                                                    <TrendingUp className="w-3 h-3" /> High Relevance
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
                                            <a href={article.link} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
                                                {article.title}
                                            </a>
                                        </h3>

                                        <p className="text-gray-600 mb-4 line-clamp-2">
                                            {article.description}
                                        </p>

                                        <div className="flex items-center gap-4">
                                            <a
                                                href={article.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => markAsRead(article.id)}
                                                className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                                            >
                                                Read Full Story <ExternalLink className="w-4 h-4" />
                                            </a>
                                            <button
                                                onClick={() => toggleFavorite(article.id, article.is_favorited)}
                                                className={`text-sm font-medium flex items-center gap-1 transition-colors ${article.is_favorited ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'
                                                    }`}
                                            >
                                                <Star className={`w-4 h-4 ${article.is_favorited ? 'fill-current' : ''}`} />
                                                {article.is_favorited ? 'Saved' : 'Save'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {filteredArticles.length === 0 && (
                            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                                <p className="text-gray-500">No articles found matching your criteria</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Filter className="w-5 h-5 text-blue-600" />
                            Top Keywords
                        </h3>
                        <div className="space-y-2">
                            {keywords.slice(0, 10).map((k) => (
                                <div key={k.keyword} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                                    <span className="text-gray-700 font-medium">{k.keyword}</span>
                                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full">
                                        {k.count}
                                    </span>
                                </div>
                            ))}

                            {keywords.length === 0 && (
                                <p className="text-sm text-gray-500 text-center py-4">No keywords tracked yet</p>
                            )}
                        </div>
                        <button className="w-full mt-4 py-2 border border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-all">
                            + Add New Keyword
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
