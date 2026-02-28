import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Notification } from '../../types';

interface NotificationState {
    items: Notification[];
    unreadCount: number;
}

const initialState: NotificationState = {
    items: [],
    unreadCount: 0,
};

export const notificationSlice = createSlice({
    name: 'notifications',
    initialState,
    reducers: {
        addNotification: (state, action: PayloadAction<Omit<Notification, 'id' | 'createdAt' | 'isRead'>>) => {
            state.items.unshift({
                ...action.payload,
                id: Math.random().toString(36).substring(7),
                createdAt: new Date().toISOString(),
                isRead: false
            });
            state.unreadCount += 1;
        },
        markAllAsRead: (state) => {
            state.items.forEach(item => { item.isRead = true; });
            state.unreadCount = 0;
        }
    }
});

export const { addNotification, markAllAsRead } = notificationSlice.actions;
export default notificationSlice.reducer;
