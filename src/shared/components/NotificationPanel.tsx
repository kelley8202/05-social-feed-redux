import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageSquare, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { markAllAsRead } from '../../features/notifications/notificationSlice';

export const NotificationPanel = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    const dispatch = useAppDispatch();
    const notifications = useAppSelector(state => state.notifications.items);
    const unreadCount = useAppSelector(state => state.notifications.unreadCount);

    if (!isOpen) return null;

    const getIcon = (type: string) => {
        switch (type) {
            case 'like': return <Heart className="w-4 h-4 text-rose-500" />;
            case 'comment': return <MessageSquare className="w-4 h-4 text-blue-500" />;
            case 'purchase': return <ShoppingBag className="w-4 h-4 text-indigo-500" />;
            default: return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
        }
    };

    return (
        <>
            <div className="fixed inset-0 z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute top-12 right-0 sm:-right-4 w-80 bg-slate-900 border border-slate-700 shadow-2xl shadow-black/50 rounded-2xl z-50 overflow-hidden"
            >
                <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-800/50">
                    <h3 className="font-bold text-slate-100">Notifications</h3>
                    {unreadCount > 0 && (
                        <button
                            onClick={() => dispatch(markAllAsRead())}
                            className="text-xs font-medium text-brand-400 hover:text-brand-300"
                        >
                            Mark all as read
                        </button>
                    )}
                </div>

                <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                    {notifications.length === 0 ? (
                        <div className="p-8 text-center text-slate-500 text-sm">
                            You are all caught up!
                        </div>
                    ) : (
                        <AnimatePresence>
                            {notifications.map(notif => (
                                <motion.div
                                    key={notif.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`p-4 border-b border-slate-800/50 flex gap-3 hover:bg-slate-800/80 transition-colors cursor-pointer ${notif.isRead ? 'opacity-60' : ''}`}
                                >
                                    <div className="mt-1 flex-shrink-0">
                                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                                            {getIcon(notif.type)}
                                        </div>
                                    </div>
                                    <div>
                                        <p className={`text-sm ${notif.isRead ? 'text-slate-400' : 'text-slate-200'}`}>
                                            {notif.message}
                                        </p>
                                        <span className="text-xs text-slate-500 mt-1 block">Just now</span>
                                    </div>
                                    {!notif.isRead && (
                                        <div className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0 mt-2 ml-auto" />
                                    )}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}
                </div>
            </motion.div>
        </>
    );
};
