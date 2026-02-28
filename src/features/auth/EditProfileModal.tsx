import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { updateProfile } from './authSlice';
import { Save, X } from 'lucide-react';

export const EditProfileModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const user = useAppSelector(state => state.auth.user);
    const dispatch = useAppDispatch();

    const [name, setName] = useState(user?.name || '');
    const [bio, setBio] = useState(user?.bio || '');
    const [avatar, setAvatar] = useState(user?.avatar || '');

    if (!isOpen || !user) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(updateProfile({ name, bio, avatar }));
        onClose();
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]" onClick={onClose} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl z-[70]">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-100">Edit Profile</h2>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Avatar edit logic */}
                    <div className="flex flex-col items-center justify-center mb-6 gap-4">
                        <div className="relative group cursor-pointer">
                            <img src={avatar || user.avatar} alt="Avatar" className="w-24 h-24 rounded-full border-4 border-slate-800 object-cover" />
                        </div>
                        <div className="w-full">
                            <label className="block text-sm text-slate-400 mb-1 ml-1 text-center">Avatar Image URL</label>
                            <input
                                type="text"
                                value={avatar}
                                onChange={e => setAvatar(e.target.value)}
                                placeholder="https://example.com/image.jpg"
                                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/50 text-center text-sm"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-slate-400 mb-1 ml-1">Display Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-400 mb-1 ml-1">Bio</label>
                        <textarea
                            value={bio}
                            onChange={e => setBio(e.target.value)}
                            rows={3}
                            className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-4 py-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                        />
                    </div>

                    <button type="submit" className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 mt-4">
                        <Save className="w-5 h-5" />
                        Save Changes
                    </button>
                </form>
            </div>
        </>
    );
};
