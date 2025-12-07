import { Link, useLocation } from 'react-router-dom';
import { Youtube, Newspaper, Linkedin, LayoutDashboard } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const location = useLocation();

    const navItems = [
        { path: '/youtube', label: 'YouTube Tracker', icon: Youtube, color: 'text-red-500' },
        { path: '/news', label: 'News Tracker', icon: Newspaper, color: 'text-blue-500' },
        { path: '/linkedin', label: 'LinkedIn Tracker', icon: Linkedin, color: 'text-blue-700' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 fixed h-full z-10 transition-transform">
                <div className="p-6 border-b border-gray-200">
                    <Link to="/" className="flex items-center gap-2">
                        <LayoutDashboard className="w-8 h-8 text-indigo-600" />
                        <span className="text-xl font-bold text-gray-900">Tracker OS</span>
                    </Link>
                </div>

                <nav className="p-4 space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                                    ? 'bg-indigo-50 text-indigo-700 font-medium shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 ${item.color}`} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 w-full p-6 border-t border-gray-200 bg-gray-50">
                    <p className="text-xs text-center text-gray-500">
                        Unified Tracker System v1.0
                    </p>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
