import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { api } from '../services/api';
import cartReducer from '../features/marketplace/cartSlice';
import notificationReducer from '../features/notifications/notificationSlice';
import themeReducer from '../features/theme/themeSlice';
import authReducer from '../features/auth/authSlice';
import chatReducer from '../features/chat/chatSlice';

const rootReducer = combineReducers({
    [api.reducerPath]: api.reducer,
    cart: cartReducer,
    notifications: notificationReducer,
    theme: themeReducer,
    auth: authReducer,
    chat: chatReducer,
});

// Load persistent auth state from Local Storage
const loadState = () => {
    try {
        const storedUsers = localStorage.getItem('social_mock_users');
        const activeUserId = localStorage.getItem('social_active_user'); // Track who is logged in
        if (storedUsers && activeUserId) {
            const users = JSON.parse(storedUsers);
            // Search for the active user in the stored "database"
            for (const email in users) {
                if (users[email].user.id === activeUserId) {
                    return {
                        auth: {
                            isAuthenticated: true,
                            user: users[email].user,
                            followedUsers: JSON.parse(localStorage.getItem(`social_follows_${activeUserId}`) || '{}')
                        }
                    };
                }
            }
        }
    } catch (e) {
        console.warn('Failed to load state from localStorage', e);
    }
    return undefined;
};

export const store = configureStore({
    reducer: rootReducer,
    preloadedState: loadState(),
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
