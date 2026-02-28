import { createApi } from '@reduxjs/toolkit/query/react';

// Fake base query that simulates network latency
const fakeBaseQuery = async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { data: null };
};

export const api = createApi({
    reducerPath: 'api',
    baseQuery: fakeBaseQuery,
    tagTypes: ['Post', 'User', 'Comment', 'Notification'],
    endpoints: () => ({}),
});
