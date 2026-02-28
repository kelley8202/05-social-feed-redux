import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../../types';

interface AuthState {
    isAuthenticated: boolean;
    user: User | null;
    followedUsers: Record<string, boolean>;
}

const initialState: AuthState = {
    isAuthenticated: false, // Default is logged out
    user: null,
    followedUsers: {},
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<User>) => {
            state.isAuthenticated = true;
            state.user = action.payload;

            // Load followed users for this account
            const storedFollows = localStorage.getItem(`social_follows_${action.payload.id}`);
            if (storedFollows) {
                state.followedUsers = JSON.parse(storedFollows);
            } else {
                state.followedUsers = {};
            }
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
            state.followedUsers = {};
            localStorage.removeItem('social_active_user');
        },
        toggleFollow: (state, action: PayloadAction<string>) => {
            const userId = action.payload;
            if (state.user) {
                state.followedUsers[userId] = !state.followedUsers[userId];
                localStorage.setItem(`social_follows_${state.user.id}`, JSON.stringify(state.followedUsers));
            }
        },
        updateProfile: (state, action: PayloadAction<Partial<User>>) => {
            if (state.user) {
                state.user = { ...state.user, ...action.payload };

                // Persist the updated user profile into localStorage
                const stored = localStorage.getItem('social_mock_users');
                if (stored) {
                    const users = JSON.parse(stored);
                    // Find the matching user in our mock DB and update it
                    for (const emailKey in users) {
                        if (users[emailKey].user.id === state.user.id) {
                            users[emailKey].user = state.user;
                            localStorage.setItem('social_mock_users', JSON.stringify(users));
                            break;
                        }
                    }
                }
            }
        }
    }
});

export const { login, logout, updateProfile, toggleFollow } = authSlice.actions;
export default authSlice.reducer;
