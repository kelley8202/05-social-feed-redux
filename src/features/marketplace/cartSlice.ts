import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../types';

interface CartState {
    items: Product[];
    total: number;
}

const initialState: CartState = {
    items: [],
    total: 0,
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Product>) => {
            // Unique items check (assuming digital goods like badges/avatars only need 1 quantity)
            if (!state.items.find(i => i.id === action.payload.id)) {
                state.items.push(action.payload);
                state.total += action.payload.price;
            }
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            const index = state.items.findIndex(i => i.id === action.payload);
            if (index !== -1) {
                state.total -= state.items[index].price;
                state.items.splice(index, 1);
            }
        },
        clearCart: (state) => {
            state.items = [];
            state.total = 0;
        }
    }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
