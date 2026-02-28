import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { setThemeColor } from './themeSlice';
import type { ThemeColor } from './themeSlice';

const THEMES: { id: ThemeColor; color: string; label: string }[] = [
    { id: 'blue', color: 'bg-blue-500', label: 'Default Blue' },
    { id: 'pink', color: 'bg-pink-500', label: 'Neon Pink' },
    { id: 'emerald', color: 'bg-emerald-500', label: 'Emerald' },
    { id: 'amber', color: 'bg-amber-500', label: 'Sunset' },
];

export const ThemeSelector = () => {
    const dispatch = useAppDispatch();
    const currentTheme = useAppSelector(state => state.theme.color);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', currentTheme);
    }, [currentTheme]);

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6 shadow-sm">
            <h2 className="font-bold text-slate-100 mb-3 text-sm">Theme Customizer</h2>
            <div className="flex gap-3">
                {THEMES.map(theme => (
                    <button
                        key={theme.id}
                        onClick={() => dispatch(setThemeColor(theme.id))}
                        className={`w-8 h-8 rounded-full ${theme.color} ring-2 ring-offset-2 ring-offset-slate-900 transition-all hover:scale-110 ${currentTheme === theme.id ? 'ring-slate-300 scale-110' : 'ring-transparent opacity-60 hover:opacity-100'
                            }`}
                        title={theme.label}
                    />
                ))}
            </div>
        </div>
    );
};
