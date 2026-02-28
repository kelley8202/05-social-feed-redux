import { api } from '../../services/api';
import type { Post } from '../../types';
import { initialPosts } from './mockData';

// In-memory mock DB
let postsState = [...initialPosts];

export const feedApi = api.injectEndpoints({
    endpoints: (build) => ({
        getPosts: build.query<Post[], void>({
            queryFn: async () => {
                // Return structured data directly as it's a mock
                // Instead of infinite scroll complexity for the mock, we'll return all posts directly
                return { data: [...postsState] };
            },
            providesTags: (result) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Post' as const, id })),
                        { type: 'Post', id: 'LIST' },
                    ]
                    : [{ type: 'Post', id: 'LIST' }],
        }),

        toggleLike: build.mutation<Post, string>({
            queryFn: async (postId) => {
                const postIndex = postsState.findIndex((p) => p.id === postId);
                if (postIndex !== -1) {
                    const post = { ...postsState[postIndex] };
                    post.hasLiked = !post.hasLiked;
                    post.likes += post.hasLiked ? 1 : -1;
                    postsState[postIndex] = post;
                    return { data: post };
                }
                return { error: { status: 404, data: 'Post not found' } };
            },
            // Optimistic update
            async onQueryStarted(postId, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    feedApi.util.updateQueryData('getPosts', undefined, (draft) => {
                        const post = draft.find((p) => p.id === postId);
                        if (post) {
                            post.hasLiked = !post.hasLiked;
                            post.likes += post.hasLiked ? 1 : -1;
                        }
                    })
                );
                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo();
                }
            },
        }),

        addComment: build.mutation<Post, { postId: string; text: string }>({
            queryFn: async ({ postId }) => {
                const postIndex = postsState.findIndex((p) => p.id === postId);
                if (postIndex !== -1) {
                    const post = { ...postsState[postIndex] };
                    post.commentCount += 1;
                    postsState[postIndex] = post;
                    return { data: post };
                }
                return { error: { status: 404, data: 'Post not found' } };
            },
            // We invalidate the Post list to reflect the new comment count
            invalidatesTags: (_result, _error, { postId }) => [{ type: 'Post', id: postId }],
        }),

        addPost: build.mutation<Post, { content: string; image?: string; userId: string }>({
            queryFn: async ({ content, image, userId }) => {
                const newPost: Post = {
                    id: Math.random().toString(36).substring(7),
                    userId,
                    content,
                    image,
                    createdAt: new Date().toISOString(),
                    likes: 0,
                    hasLiked: false,
                    commentCount: 0,
                };
                postsState = [newPost, ...postsState];
                return { data: newPost };
            },
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    feedApi.util.updateQueryData('getPosts', undefined, (draft) => {
                        const newPost: Post = {
                            id: 'temp-' + Date.now(),
                            userId: arg.userId,
                            content: arg.content,
                            image: arg.image,
                            createdAt: new Date().toISOString(),
                            likes: 0,
                            hasLiked: false,
                            commentCount: 0,
                        };
                        draft.unshift(newPost);
                    })
                );
                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo();
                }
            },
        })
    }),
});

export const { useGetPostsQuery, useToggleLikeMutation, useAddCommentMutation, useAddPostMutation } = feedApi;
