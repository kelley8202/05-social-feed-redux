import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type ThemeColor = 'blue' | 'pink' | 'emerald' | 'amber';

interface ThemeState {
    color: ThemeColor;
}

const initialState: ThemeState = {
    color: 'blue',
};

export const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        setThemeColor: (state, action: PayloadAction<ThemeColor>) => {
            state.color = action.payload;
            // In a real app we could sync to localStorage here or inside a middleware
        }
    }
});

export const { setThemeColor } = themeSlice.actions;
export default themeSlice.reducer;
