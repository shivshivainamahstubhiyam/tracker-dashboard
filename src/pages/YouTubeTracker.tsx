import { useState, useEffect } from 'react';
import { supabase, isConfigured } from '../lib/supabase';
import { Plus, Search, Trash2, ExternalLink, Youtube, Clock, TrendingUp } from 'lucide-react';

interface Channel {
    id: string;
    name: string;
    url: string;
    thumbnail: string;
    subscribers: string;
    video_count: number;
    added_at: string;
}

interface Video {
    id: string;
    channel_id: string;
    title: string;
    description: string;
    thumbnail: string;
    url: string;
    published_at: string;
    created_at: string;
    channel?: { name: string };
}

const MOCK_CHANNELS: Channel[] = [
    { id: '1', name: 'MKBHD', url: '#', thumbnail: '', subscribers: '18M', video_count: 1500, added_at: new Date().toISOString() },
    { id: '2', name: 'Veritasium', url: '#', thumbnail: '', subscribers: '14M', video_count: 500, added_at: new Date().toISOString() }
];

const MOCK_VIDEOS: Video[] = [
    {
        id: '1', channel_id: '1', title: 'The New iPhone is...', description: 'Reviewing the latest tech',
        thumbnail: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
        url: '#', published_at: new Date().toISOString(), created_at: new Date().toISOString(),
        channel: { name: 'MKBHD' }
    },
    {
        id: '2', channel_id: '2', title: 'Physics is Fun', description: 'Explaining gravity',
        thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80',
        url: '#', published_at: new Date().toISOString(), created_at: new Date().toISOString(),
        channel: { name: 'Veritasium' }
    }
];

export default function YouTubeTracker() {
    const [channels, setChannels] = useState<Channel[]>([]);
    const [videos, setVideos] = useState<Video[]>([]);
    const [newChannelUrl, setNewChannelUrl] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState<'channels' | 'videos'>('channels');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchChannels();
        fetchVideos();

        if (isConfigured) {
            const channelSubscription = supabase
                .channel('youtube_changes')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'youtube_channels' }, fetchChannels)
                .on('postgres_changes', { event: '*', schema: 'public', table: 'youtube_videos' }, fetchVideos)
                .subscribe();
            return () => { channelSubscription.unsubscribe(); };
        }
    }, []);

    const fetchChannels = async () => {
        try {
            if (!isConfigured) {
                setChannels(MOCK_CHANNELS);
                setLoading(false);
                return;
            }
            const { data, error } = await supabase
                .from('youtube_channels')
                .select('*')
                .order('added_at', { ascending: false });

            if (error) throw error;
            setChannels(data || []);
        } catch (error) {
            console.error('Error fetching channels:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchVideos = async () => {
        try {
            if (!isConfigured) {
                setVideos(MOCK_VIDEOS);
                return;
            }
            const { data, error } = await supabase
                .from('youtube_videos')
                .select('*, channel:youtube_channels(name)')
                .order('published_at', { ascending: false })
                .limit(50);

            if (error) throw error;
            setVideos(data || []);
        } catch (error) {
            console.error('Error fetching videos:', error);
        }
    };

    const addChannel = async () => {
        if (!newChannelUrl.trim()) return;
        alert('Please add this channel via your n8n workflow or backend process to ensure proper metadata fetching.');
        setNewChannelUrl('');
    };

    const removeChannel = async (id: string) => {
        if (!confirm('Are you sure you want to delete this channel?')) return;
        const { error } = await supabase.from('youtube_channels').delete().eq('id', id);
        if (error) console.error('Error deleting channel:', error);
        else fetchChannels();
    };

    const filteredChannels = channels.filter(channel =>
        channel.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-100 rounded-xl">
                        <Youtube className="w-8 h-8 text-red-600" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">YouTube Channel Tracker</h1>
                        <p className="text-gray-500">Monitor your favorite creators without distractions</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab('channels')}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'channels' ? 'bg-red-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        Channels
                    </button>
                    <button
                        onClick={() => setActiveTab('videos')}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'videos' ? 'bg-red-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        Latest Videos
                    </button>
                </div>
            </div>

            {activeTab === 'channels' && (
                <>
                    {/* Controls */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-2 relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search tracked channels..."
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 transition-all shadow-sm"
                            />
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newChannelUrl}
                                onChange={(e) => setNewChannelUrl(e.target.value)}
                                placeholder="Channel ID or URL"
                                className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 shadow-sm"
                            />
                            <button
                                onClick={addChannel}
                                className="px-6 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all shadow-md flex items-center justify-center"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredChannels.map(channel => (
                            <div
                                key={channel.id}
                                className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-red-200 hover:shadow-lg transition-all group"
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <img
                                        src={channel.thumbnail || `https://api.dicebear.com/7.x/initials/svg?seed=${channel.name}`}
                                        alt={channel.name}
                                        className="w-16 h-16 rounded-full object-cover border-2 border-red-100"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-bold text-gray-900 truncate">{channel.name}</h3>
                                        <p className="text-sm text-gray-500">{channel.subscribers} subscribers</p>
                                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                                            <Clock className="w-3 h-3" />
                                            Added {new Date(channel.added_at).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2 pt-4 border-t border-gray-100">
                                    <a
                                        href={channel.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 py-2 bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        Visit Channel
                                    </a>
                                    <button
                                        onClick={() => removeChannel(channel.id)}
                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {channels.length === 0 && !loading && (
                        <div className="text-center py-12">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Youtube className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-medium text-gray-900">No channels tracked</h3>
                            <p className="text-gray-500 mt-2">Add a YouTube channel to get started</p>
                        </div>
                    )}
                </>
            )}

            {activeTab === 'videos' && (
                <div className="space-y-4">
                    {videos.map(video => (
                        <div key={video.id} className="bg-white p-4 rounded-xl border border-gray-200 hover:shadow-md transition-all flex gap-4">
                            <div className="w-48 h-28 flex-shrink-0">
                                <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    className="w-full h-full object-cover rounded-lg"
                                />
                            </div>
                            <div className="flex-1 flex flex-col justify-between py-1">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{video.title}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-sm font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                                            {(video.channel as any)?.name}
                                        </span>
                                        <span className="text-sm text-gray-500 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {new Date(video.published_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mt-2 text-sm line-clamp-2">{video.description}</p>
                                </div>
                                <div className="mt-2">
                                    <a
                                        href={video.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700"
                                    >
                                        Watch Video <ExternalLink className="w-3 h-3" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}

                    {videos.length === 0 && !loading && (
                        <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
                            <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500">No recent videos found</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
