import { useState } from 'react';
import { useAppSelector } from '../../app/hooks';
import { Layout } from '../../shared/components/Layout';
import { EditProfileModal } from './EditProfileModal';
import { Calendar, MapPin, Link as LinkIcon, Edit3 } from 'lucide-react';
import { useGetPostsQuery, useToggleLikeMutation, useAddCommentMutation } from '../feed/feedApi';
import { PostCard } from '../feed/components/PostCard';
import { MarketplaceWidget } from '../marketplace/MarketplaceWidget';
import { useAppDispatch } from '../../app/hooks';
import { addNotification } from '../notifications/notificationSlice';

export const Profile = () => {
    const user = useAppSelector(state => state.auth.user);
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const dispatch = useAppDispatch();
    const [toggleLike] = useToggleLikeMutation();
    const [addComment] = useAddCommentMutation();

    // Get posts and filter for only the user's posts
    const { data: allPosts } = useGetPostsQuery();
    const userPosts = allPosts?.filter(post => post.userId === user?.id) || [];

    if (!user) return null;

    return (
        <Layout>
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Main Content */}
                <div className="flex-1 w-full max-w-2xl mx-auto lg:mx-0">
                    {/* Profile Header Card */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden mb-6 shadow-sm">
                        {/* Cover Photo */}
                        <div className="h-32 sm:h-48 bg-gradient-to-r from-brand-600 to-purple-600 w-full relative">
                            <div className="absolute inset-0 bg-black/20" />
                        </div>

                        <div className="px-4 sm:px-6 pb-6 relative">
                            {/* Avatar & Edit Button Row */}
                            <div className="flex justify-between items-end -mt-12 sm:-mt-16 mb-4 relative z-10">
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-slate-900 bg-slate-800"
                                />
                                <button
                                    onClick={() => setEditModalOpen(true)}
                                    className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-4 py-1.5 rounded-full font-semibold text-sm transition-colors flex items-center gap-2 mb-2 sm:mb-0"
                                >
                                    <Edit3 className="w-4 h-4" />
                                    <span className="hidden sm:inline">Edit Profile</span>
                                </button>
                            </div>

                            {/* User Info */}
                            <div>
                                <h1 className="text-2xl font-bold text-slate-100">{user.name}</h1>
                                <p className="text-slate-500">@{user.username}</p>
                            </div>

                            <div className="mt-4 text-slate-300">
                                <p>{user.bio || 'This user has no biography yet.'}</p>
                            </div>

                            <div className="flex flex-wrap gap-4 mt-4 text-slate-400 text-sm">
                                <div className="flex items-center gap-1.5">
                                    <MapPin className="w-4 h-4" />
                                    <span>San Francisco, CA</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <LinkIcon className="w-4 h-4" />
                                    <a href="#" className="text-brand-400 hover:underline">github.com/react-dev</a>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="w-4 h-4" />
                                    <span>Joined Oct 2023</span>
                                </div>
                            </div>

                            <div className="flex gap-6 mt-6">
                                <div className="flex items-baseline gap-1.5">
                                    <span className="font-bold text-slate-100">1,234</span>
                                    <span className="text-slate-500 text-sm">Following</span>
                                </div>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="font-bold text-slate-100">5.6K</span>
                                    <span className="text-slate-500 text-sm">Followers</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* User's Posts */}
                    <h2 className="text-xl font-bold text-slate-100 mb-4 px-2">Posts</h2>
                    <div className="space-y-4">
                        {userPosts.length > 0 ? (
                            userPosts.map(post => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    onLike={() => {
                                        toggleLike(post.id);
                                    }}
                                    onComment={() => {
                                        addComment({ postId: post.id, text: 'Nice profile post!' });
                                        dispatch(addNotification({
                                            userId: user?.id || '',
                                            type: 'comment',
                                            message: `A comment was added to your profile post.`
                                        }));
                                    }}
                                />
                            ))
                        ) : (
                            <div className="text-center p-8 text-slate-500 bg-slate-900 border border-slate-800 rounded-2xl">
                                No posts yet.
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Sidebar */}
                <aside className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6 sticky top-24">
                    <MarketplaceWidget />
                </aside>
            </div>

            <EditProfileModal isOpen={isEditModalOpen} onClose={() => setEditModalOpen(false)} />
        </Layout>
    );
}
