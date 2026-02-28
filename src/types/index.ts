export type User = {
    id: string;
    name: string;
    username: string;
    avatar: string;
    bio?: string;
    isVerified?: boolean;
};

export type Comment = {
    id: string;
    postId: string;
    userId: string;
    text: string;
    createdAt: string;
    likes: number;
};

export type Post = {
    id: string;
    userId: string;
    content: string;
    image?: string;
    createdAt: string;
    likes: number;
    hasLiked: boolean;
    commentCount: number;
};

export type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: 'avatar' | 'badge' | 'theme';
};

export type Notification = {
    id: string;
    userId: string;
    type: 'like' | 'comment' | 'purchase' | 'system';
    message: string;
    isRead: boolean;
    createdAt: string;
};
