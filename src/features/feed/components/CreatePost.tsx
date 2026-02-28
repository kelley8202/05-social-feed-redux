import { useState, useRef } from 'react';
import { Image, Smile, Send } from 'lucide-react';
import { useAddPostMutation } from '../feedApi';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { addNotification } from '../../notifications/notificationSlice';

export const CreatePost = () => {
    const user = useAppSelector(state => state.auth.user);
    const [content, setContent] = useState('');
    const [addPost, { isLoading }] = useAddPostMutation();
    const dispatch = useAppDispatch();
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleSubmit = async () => {
        if (!content.trim() && !isLoading || !user) return;

        try {
            await addPost({
                content,
                userId: user.id || 'u1',
                // Fake random image attach if they typed "img" just for fun
                image: content.toLowerCase().includes('img') ? `https://picsum.photos/seed/${Date.now()}/800/400` : undefined
            }).unwrap();

            setContent('');
            dispatch(addNotification({
                userId: user.id || 'u1',
                type: 'system',
                message: 'Your post was published successfully!'
            }));
        } catch (error) {
            console.error('Failed to post', error);
        }
    };

    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setContent(e.target.value);
        // Auto-resize textarea
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 mb-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-brand-500 rounded-l-2xl" />
            <div className="flex gap-4">
                <img
                    src={user?.avatar || 'https://i.pravatar.cc/150'}
                    alt="Current User"
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-800 flex-shrink-0 object-cover"
                />
                <div className="flex-1">
                    <textarea
                        ref={textareaRef}
                        value={content}
                        onChange={handleInput}
                        placeholder="What's on your mind?"
                        className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 text-lg resize-none focus:outline-none min-h-[44px] sm:min-h-[56px]"
                        rows={1}
                    />

                    <div className="border-t border-slate-800/60 mt-3 pt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                className="p-2 text-brand-400 hover:bg-brand-500/10 rounded-full transition-colors"
                                title="Add Image (Type 'img' in text to simulate)"
                            >
                                <Image className="w-5 h-5" />
                            </button>
                            <button
                                type="button"
                                className="p-2 text-brand-400 hover:bg-brand-500/10 rounded-full transition-colors md:block hidden"
                            >
                                <Smile className="w-5 h-5" />
                            </button>
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={!content.trim() || isLoading}
                            className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2 rounded-full font-semibold text-sm transition-colors"
                        >
                            <span>{isLoading ? 'Posting...' : 'Post'}</span>
                            {!isLoading && <Send className="w-4 h-4" />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
