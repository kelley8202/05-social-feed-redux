import { UserPlus, MessageCircle } from 'lucide-react';
import { initialUsers } from '../../features/feed/mockData';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleFollow } from '../../features/auth/authSlice';
import { openChat } from '../../features/chat/chatSlice';

// Get a few users excluding the current one
const suggestions = Object.values(initialUsers).filter(u => u.id !== 'u1').slice(0, 3);

export const SuggestedFriends = () => {
    const dispatch = useAppDispatch();
    const followed = useAppSelector(state => state.auth.followedUsers || {});

    const handleToggleFollow = (id: string) => {
        dispatch(toggleFollow(id));
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-slate-100 mb-4 text-sm">Suggested for you</h2>
            <div className="space-y-4">
                {suggestions.map(user => {
                    const isFollowing = followed[user.id];
                    return (
                        <div key={user.id} className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border border-slate-800 flex-shrink-0" />
                                <div className="truncate">
                                    <h3 className="font-semibold text-slate-200 text-sm truncate">{user.name}</h3>
                                    <p className="text-xs text-slate-500 truncate">{user.username}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                                <button
                                    onClick={() => dispatch(openChat(user.id))}
                                    className="p-2 rounded-full transition-all bg-brand-500/10 text-brand-400 hover:bg-brand-500 hover:text-white"
                                    title="Message"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => handleToggleFollow(user.id)}
                                    className={`p-2 rounded-full transition-all ${isFollowing ? 'bg-slate-800 text-slate-300' : 'bg-brand-500/10 text-brand-400 hover:bg-brand-500 hover:text-white'
                                        }`}
                                    title={isFollowing ? 'Unfollow' : 'Follow'}
                                >
                                    {isFollowing ? <UserPlus className="w-4 h-4 opacity-50" /> : <UserPlus className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
