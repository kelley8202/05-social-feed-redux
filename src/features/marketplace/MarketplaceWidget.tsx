import { ShoppingBag, Plus, Check } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { addToCart } from './cartSlice';
import { addNotification } from '../notifications/notificationSlice';
import type { Product } from '../../types';

const mockProducts: Product[] = [
    { id: '1', name: 'Golden Badge', description: 'Show you are a premium member', price: 4.99, image: '🎖️', category: 'badge' },
    { id: '2', name: 'Neon Theme', description: 'Unlock the glowing neon theme', price: 9.99, image: '✨', category: 'theme' },
    { id: '3', name: 'Pro Avatar Ring', description: 'Highlight your avatar in the feed', price: 2.99, image: '🔥', category: 'avatar' },
];

export const MarketplaceWidget = () => {
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector(state => state.cart.items);

    const handleBuy = (product: Product) => {
        if (cartItems.find(i => i.id === product.id)) return;

        dispatch(addToCart(product));
        dispatch(addNotification({
            userId: 'u1',
            type: 'purchase',
            message: `Added ${product.name} to cart!`
        }));
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sticky top-24 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-xl bg-indigo-500/10">
                    <ShoppingBag className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                    <h2 className="font-bold text-slate-100 leading-tight">Mini Marketplace</h2>
                    <p className="text-xs text-slate-500">Upgrade your experience</p>
                </div>
            </div>
            <div className="space-y-3">
                {mockProducts.map(product => {
                    const inCart = cartItems.some(i => i.id === product.id);
                    return (
                        <div key={product.id} className="flex flex-col gap-2 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-slate-600 transition-colors">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-xl shadow-inner border border-slate-700">
                                        {product.image}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-200 text-sm leading-none mb-1.5">{product.name}</h3>
                                        <p className="text-xs text-brand-400 font-medium">${product.price}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleBuy(product)}
                                    disabled={inCart}
                                    className={`p-2 rounded-lg transition-all ${inCart ? 'bg-emerald-500/10 text-emerald-500' : 'bg-brand-500/10 text-brand-400 hover:bg-brand-500 hover:text-white'}`}
                                >
                                    {inCart ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
