import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface ChatMessage {
    id: string;
    text: string;
    isSender: boolean;
    timestamp: string;
}

interface ChatState {
    isOpen: boolean;
    activeContactId: string | null;
    messages: Record<string, ChatMessage[]>;
}

const initialState: ChatState = {
    isOpen: false,
    activeContactId: null,
    messages: {}
};

export const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        openChat: (state, action: PayloadAction<string>) => {
            state.isOpen = true;
            state.activeContactId = action.payload;
        },
        closeChat: (state) => {
            state.isOpen = false;
        },
        sendMessage: (state, action: PayloadAction<{ contactId: string, text: string }>) => {
            const { contactId, text } = action.payload;
            if (!state.messages[contactId]) {
                state.messages[contactId] = [];
            }
            state.messages[contactId].push({
                id: Date.now().toString(),
                text,
                isSender: true,
                timestamp: new Date().toISOString(),
            });
        },
        receiveMessage: (state, action: PayloadAction<{ contactId: string, text: string }>) => {
            const { contactId, text } = action.payload;
            if (!state.messages[contactId]) {
                state.messages[contactId] = [];
            }
            state.messages[contactId].push({
                id: Date.now().toString(),
                text,
                isSender: false,
                timestamp: new Date().toISOString(),
            });
        }
    }
});

export const { openChat, closeChat, sendMessage, receiveMessage } = chatSlice.actions;
export default chatSlice.reducer;
