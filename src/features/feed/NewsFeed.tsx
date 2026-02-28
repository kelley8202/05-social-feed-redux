import { useGetPostsQuery, useToggleLikeMutation, useAddCommentMutation } from './feedApi';
import { PostCard } from './components/PostCard';
import { useAppDispatch } from '../../app/hooks';
import { addNotification } from '../notifications/notificationSlice';

export const NewsFeed = () => {
    const { data: posts, isLoading, isError } = useGetPostsQuery();
    const [toggleLike] = useToggleLikeMutation();
    const [addComment] = useAddCommentMutation();
    const dispatch = useAppDispatch();

    const handleLike = async (postId: string) => {
        try {
            const result = await toggleLike(postId).unwrap();
            if (result.hasLiked) {
                dispatch(addNotification({
                    userId: 'u1',
                    type: 'like',
                    message: `You liked a post from ${result.userId}`
                }));
            }
        } catch (error) {
            console.error('Failed to toggle like:', error);
        }
    };

    const handleComment = async (postId: string) => {
        try {
            await addComment({ postId, text: 'Awesome post!' }).unwrap();
            dispatch(addNotification({
                userId: 'u1',
                type: 'comment',
                message: `You commented on a post`
            }));
        } catch (error) {
            console.error('Failed to add comment:', error);
        }
    };

    if (isLoading) return <div className="text-center py-10 text-slate-500 animate-pulse">Loading amazing feed...</div>;
    if (isError) return <div className="text-center py-10 text-rose-500">Something went wrong!</div>;

    return (
        <div className="max-w-xl mx-auto">
            {posts?.map((post) => (
                <PostCard
                    key={post.id}
                    post={post}
                    onLike={handleLike}
                    onComment={handleComment}
                />
            ))}
        </div>
    );
};
