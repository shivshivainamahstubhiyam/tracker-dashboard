import { useState, useEffect } from 'react';
import { supabase, isConfigured } from '../lib/supabase';
import { Linkedin, User, Briefcase, Clock, ExternalLink, Plus, Trash2 } from 'lucide-react';

interface Account {
    id: string;
    name: string;
    url: string;
    type: 'profile' | 'company';
    is_active: boolean;
    last_checked: string;
}

interface Post {
    id: string;
    account_id: string;
    content: string;
    url: string;
    published_date: string;
    created_at: string;
    account?: Account;
}

const MOCK_ACCOUNTS: Account[] = [
    { id: '1', name: 'Satya Nadella', url: '#', type: 'profile', is_active: true, last_checked: 'Now' },
    { id: '2', name: 'OpenAI', url: '#', type: 'company', is_active: true, last_checked: '1h ago' },
    { id: '3', name: 'Google DeepMind', url: '#', type: 'company', is_active: false, last_checked: '1d ago' }
];

const MOCK_POSTS: Post[] = [
    {
        id: '1', account_id: '1', content: 'Excited to announce our new partnership with... #AI #Innovation',
        url: '#', published_date: '2h ago', created_at: new Date().toISOString(),
        account: MOCK_ACCOUNTS[0]
    },
    {
        id: '2', account_id: '2', content: 'We are hiring! Join our team to build AGI.',
        url: '#', published_date: '5h ago', created_at: new Date().toISOString(),
        account: MOCK_ACCOUNTS[1]
    }
];

export default function LinkedInTracker() {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [posts, setPosts] = useState<Post[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newAccount, setNewAccount] = useState({ name: '', url: '', type: 'profile' });

    useEffect(() => {
        fetchAccounts();
        fetchPosts();

        if (isConfigured) {
            const sub = supabase.channel('linkedin_changes')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'linkedin_accounts' }, fetchAccounts)
                .on('postgres_changes', { event: '*', schema: 'public', table: 'linkedin_posts' }, fetchPosts)
                .subscribe();
            return () => { sub.unsubscribe(); }
        }
    }, []);

    const fetchAccounts = async () => {
        if (!isConfigured) {
            setAccounts(MOCK_ACCOUNTS);
            return;
        }
        const { data } = await supabase.from('linkedin_accounts').select('*').order('created_at', { ascending: false });
        if (data) setAccounts(data);
    };

    const fetchPosts = async () => {
        if (!isConfigured) {
            setPosts(MOCK_POSTS);
            return;
        }
        const { data } = await supabase.from('linkedin_posts').select('*, account:linkedin_accounts(*)').order('created_at', { ascending: false }).limit(50);
        if (data) setPosts(data);
    };

    const addAccount = async (e: React.FormEvent) => {
        e.preventDefault();
        await supabase.from('linkedin_accounts').insert([newAccount]);
        setShowAddModal(false);
        setNewAccount({ name: '', url: '', type: 'profile' });
    };

    const deleteAccount = async (id: string) => {
        if (confirm('Delete this account?')) {
            await supabase.from('linkedin_accounts').delete().eq('id', id);
        }
    };

    const toggleActive = async (id: string, current: boolean) => {
        await supabase.from('linkedin_accounts').update({ is_active: !current }).eq('id', id);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-xl">
                        <Linkedin className="w-8 h-8 text-blue-700" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">LinkedIn Tracker</h1>
                        <p className="text-gray-500">Monitor profiles and company pages</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" /> Add Account
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Posts Feed */}
                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-lg font-bold text-gray-900 mb-2">Recent Activity Feed</h2>
                    {posts.map(post => (
                        <div key={post.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <div className="flex items-start gap-4 mb-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${(post.account as any)?.type === 'company' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
                                    }`}>
                                    {(post.account as any)?.type === 'company' ? <Briefcase className="w-5 h-5" /> : <User className="w-5 h-5" />}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{(post.account as any)?.name || 'Unknown Account'}</h3>
                                    <p className="text-xs text-gray-500 flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> {post.published_date || new Date(post.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                            <p className="text-gray-700 mb-4 whitespace-pre-wrap">{post.content}</p>
                            <a
                                href={post.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors"
                            >
                                View on LinkedIn <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    ))}
                    {posts.length === 0 && (
                        <div className="bg-white p-12 rounded-xl border border-gray-200 text-center">
                            <p className="text-gray-500">No recent posts detected.</p>
                        </div>
                    )}
                </div>

                {/* Accounts List */}
                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-gray-900 mb-2">Tracked Accounts</h2>
                    {accounts.map(account => (
                        <div key={account.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${account.type === 'company' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'
                                    }`}>
                                    {account.type === 'company' ? <Briefcase className="w-4 h-4" /> : <User className="w-4 h-4" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-gray-900 truncate max-w-[120px]" title={account.name}>{account.name}</h3>
                                    <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${account.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                                        }`}>
                                        {account.is_active ? 'Active' : 'Paused'}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                <button
                                    onClick={() => toggleActive(account.id, account.is_active)}
                                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                                    title={account.is_active ? 'Pause Tracking' : 'Resume Tracking'}
                                >
                                    {account.is_active ? '⏸' : '▶'}
                                </button>
                                <button
                                    onClick={() => deleteAccount(account.id)}
                                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Add Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md">
                        <h2 className="text-xl font-bold mb-4">Add LinkedIn Account</h2>
                        <form onSubmit={addAccount} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={newAccount.name}
                                    onChange={e => setNewAccount({ ...newAccount, name: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                    placeholder="e.g. Satya Nadella"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn URL</label>
                                <input
                                    type="url"
                                    required
                                    value={newAccount.url}
                                    onChange={e => setNewAccount({ ...newAccount, url: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                    placeholder="https://linkedin.com/in/..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                <select
                                    value={newAccount.type}
                                    onChange={e => setNewAccount({ ...newAccount, type: e.target.value as any })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                >
                                    <option value="profile">Personal Profile</option>
                                    <option value="company">Company Page</option>
                                </select>
                            </div>
                            <div className="flex gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowAddModal(false)}
                                    className="flex-1 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Add Account
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
