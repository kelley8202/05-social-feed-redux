import { useState } from 'react';
import { Bell, ShoppingCart, Search, Menu } from 'lucide-react';
import { useAppSelector } from '../../app/hooks';
import { NotificationPanel } from './NotificationPanel';
import { Link } from 'react-router-dom';

export const Header = () => {
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const cartItemsCount = useAppSelector(state => state.cart.items.length);
    const unreadNotifications = useAppSelector(state => state.notifications.unreadCount);

    return (
        <header className="fixed top-0 inset-x-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 bg-gradient-to-tr from-brand-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-brand-500/25 transition-all">
                                <span className="text-white font-bold text-lg">S</span>
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-400 hidden sm:block">
                                SocialFeed
                            </span>
                        </Link>
                    </div>

                    {/* Search Bar - hidden on mobile */}
                    <div className="hidden md:block flex-1 max-w-md mx-8">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-brand-400 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search feeds..."
                                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-full pl-10 pr-4 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500/50 focus:bg-slate-800 transition-all"
                            />
                        </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        <button className="relative p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-full hover:bg-slate-800">
                            <ShoppingCart className="w-5 h-5" />
                            {cartItemsCount > 0 && (
                                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-brand-500 text-[10px] font-bold text-white flex items-center justify-center shadow-sm">
                                    {cartItemsCount}
                                </span>
                            )}
                        </button>
                        <div className="relative">
                            <button
                                onClick={() => setIsNotifOpen(!isNotifOpen)}
                                className="relative p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-full hover:bg-slate-800"
                            >
                                <Bell className="w-5 h-5" />
                                {unreadNotifications > 0 && (
                                    <span className="absolute top-1 right-1.5 w-2 h-2 rounded-full bg-rose-500 shadow-sm shadow-rose-500/50" />
                                )}
                            </button>
                            <NotificationPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
                        </div>
                        <div className="h-8 w-px bg-slate-800 mx-1 hidden sm:block" />
                        <Link to="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                            <img src={useAppSelector(state => state.auth.user)?.avatar || 'https://i.pravatar.cc/150?img=11'} alt="Profile" className="w-8 h-8 rounded-full border border-slate-700" />
                            <span className="font-medium text-sm text-slate-200 hidden md:block">
                                {useAppSelector(state => state.auth.user)?.name || 'Guest'}
                            </span>
                        </Link>
                        <button className="p-2 text-slate-400 hover:text-slate-200 sm:hidden">
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};
