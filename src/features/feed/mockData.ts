import type { Post, User } from '../../types';

export const currentUser: User = {
    id: 'u1',
    name: 'Alex Nguyen',
    username: '@alexnguyen',
    avatar: 'https://i.pravatar.cc/150?u=u1',
    isVerified: true
};

export const initialPosts: Post[] = [
    {
        id: 'p1',
        userId: 'u2',
        content: 'Just deployed my first Full-Stack React + Node.js app! The feeling when everything finally works after 3 days of debugging CORS is immaculate. 🚀🔥',
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        likes: 124,
        hasLiked: false,
        commentCount: 12,
    },
    {
        id: 'p2',
        userId: 'u3',
        content: 'What is your favorite state management tool in 2026? Im really impressed by how Redux Toolkit simplifies everything now, especially RTK Query for data fetching.',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        likes: 89,
        hasLiked: true,
        commentCount: 5,
    },
    {
        id: 'p3',
        userId: 'u4',
        content: 'Coffee + dark mode + lofi beats = ultimate coding session. ☕🎧',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        likes: 342,
        hasLiked: false,
        commentCount: 45,
    },
    {
        id: 'p4',
        userId: 'u5',
        content: 'Does anyone else spend more time setting up ESLint and Prettier than actually coding the feature? Asking for a friend... 😅',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        likes: 210,
        hasLiked: false,
        commentCount: 8,
    }
];

export const initialUsers: Record<string, User> = {
    'u1': currentUser,
    'u2': { id: 'u2', name: 'Sarah Tech', username: '@sarahtech', avatar: 'https://i.pravatar.cc/150?u=u2', isVerified: true },
    'u3': { id: 'u3', name: 'Dan Build', username: '@danb', avatar: 'https://i.pravatar.cc/150?u=u3' },
    'u4': { id: 'u4', name: 'Mia Codes', username: '@miacodes', avatar: 'https://i.pravatar.cc/150?u=u4' },
    'u5': { id: 'u5', name: 'Tom Hacker', username: '@tomh', avatar: 'https://i.pravatar.cc/150?u=u5' },
};
