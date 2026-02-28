import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageSquare, Share2, MoreHorizontal } from 'lucide-react';
import type { Post } from '../../../types';
import { initialUsers } from '../mockData';
import { useAppSelector } from '../../../app/hooks';

interface PostCardProps {
    post: Post;
    onLike: (id: string) => void;
    onComment: (id: string) => void;
}

const formatTimeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h`;
    return `${Math.floor(hrs / 24)}d`;
};

export const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment }) => {
    // If the post belongs to the currently logged in user, use their up-to-date Redux state.
    // Otherwise fallback to the mock database.
    const authUser = useAppSelector(state => state.auth.user);
    const user = (authUser?.id === post.userId) ? authUser : initialUsers[post.userId];

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 mb-4 shadow-sm relative overflow-hidden group"
        >
            {/* Glow Effect */}
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex gap-3 sm:gap-4 leading-tight">
                {/* Avatar */}
                <div className="flex-shrink-0">
                    <img src={user?.avatar || 'https://i.pravatar.cc/150'} alt={user?.name} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-800" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1.5 sm:gap-2 truncate">
                            <span className="font-bold text-slate-100 hover:text-brand-400 cursor-pointer truncate">{user?.name}</span>
                            {user?.isVerified && (
                                <span className="text-brand-400">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M22.5 12.5C22.5 18.0228 18.0228 22.5 12.5 22.5C6.97715 22.5 2.5 18.0228 2.5 12.5C2.5 6.97715 6.97715 2.5 12.5 2.5C18.0228 2.5 22.5 6.97715 22.5 12.5ZM10.2929 16.7071L17.7071 9.29289C18.0976 8.90237 18.0976 8.2692 17.7071 7.87868C17.3166 7.48815 16.6834 7.48815 16.2929 7.87868L9.58579 14.5858L7.70711 12.7071C7.31658 12.3166 6.68342 12.3166 6.29289 12.7071C5.90237 13.0976 5.90237 13.7308 6.29289 14.1213L8.87868 16.7071C9.2692 17.0976 9.90237 17.0976 10.2929 16.7071Z" />
                                    </svg>
                                </span>
                            )}
                            <span className="text-slate-500 truncate">{user?.username}</span>
                            <span className="text-slate-600">·</span>
                            <span className="text-slate-500">{formatTimeAgo(post.createdAt)}</span>
                        </div>
                        <button className="text-slate-600 hover:text-brand-400 p-1 rounded-full transition-colors hidden sm:block">
                            <MoreHorizontal className="w-4 h-4" />
                        </button>
                    </div>

                    <p className="text-slate-300 text-[15px] sm:text-base leading-relaxed mb-3 whitespace-pre-wrap">
                        {post.content}
                    </p>

                    {post.image && (
                        <div className="mb-3 rounded-2xl overflow-hidden border border-slate-800">
                            <img src={post.image} alt="Post attachment" className="w-full h-auto object-cover max-h-96" />
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-between text-slate-500 pr-2 sm:pr-8 mt-4 max-w-md">
                        <button
                            onClick={() => onComment(post.id)}
                            className="flex items-center gap-2 group transition-colors hover:text-blue-400"
                        >
                            <div className="p-2 rounded-full group-hover:bg-blue-400/10 transition-colors">
                                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                            </div>
                            <span className="text-xs sm:text-sm">{post.commentCount}</span>
                        </button>

                        <button className="flex items-center gap-2 group transition-colors hover:text-emerald-400">
                            <div className="p-2 rounded-full group-hover:bg-emerald-400/10 transition-colors">
                                <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                            </div>
                        </button>

                        <button
                            onClick={() => onLike(post.id)}
                            className={`flex items-center gap-2 group transition-colors ${post.hasLiked ? 'text-rose-500' : 'hover:text-rose-500'}`}
                        >
                            <div className="p-2 rounded-full group-hover:bg-rose-500/10 transition-colors">
                                <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${post.hasLiked ? 'fill-current' : ''}`} />
                            </div>
                            <span className="text-xs sm:text-sm">{post.likes}</span>
                        </button>
                    </div>
                </div>
            </div>
        </motion.article>
    );
};
