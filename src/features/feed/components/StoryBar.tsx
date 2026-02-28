import { useState, useMemo } from 'react';
import { initialUsers } from '../mockData';
import { useAppSelector } from '../../../app/hooks';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const baseStories = Object.values(initialUsers).map((u, i) => ({
    id: u.id,
    user: u,
    // Make first user (us) not have a new story, others do
    hasUnseen: i > 0,
    storyImage: `https://picsum.photos/seed/${u.id}/400/800`
}));

export const StoryBar = () => {
    const authUser = useAppSelector(state => state.auth.user);

    // Replace the first story's user with our authenticated Redux user
    const stories = useMemo(() => {
        const mergedStories = [...baseStories];
        if (authUser) {
            mergedStories[0] = {
                ...mergedStories[0],
                user: authUser
            };
        }
        return mergedStories;
    }, [authUser]);

    const [activeStory, setActiveStory] = useState<typeof stories[0] | null>(null);

    return (
        <>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-6 shadow-sm overflow-x-auto custom-scrollbar flex gap-4">
                {stories.map((story) => (
                    <div key={story.id} className="flex flex-col items-center gap-1.5 flex-shrink-0 w-[72px] cursor-pointer group" onClick={() => setActiveStory(story)}>
                        <div className={`p-0.5 rounded-full ${story.hasUnseen ? 'bg-gradient-to-tr from-amber-500 via-rose-500 to-brand-500 animate-pulse-slow' : 'bg-slate-700'}`}>
                            <div className="bg-slate-900 p-0.5 rounded-full h-full w-full">
                                <img
                                    src={story.user.avatar}
                                    alt={story.user.name}
                                    className="w-14 h-14 rounded-full border-2 border-slate-900 group-hover:scale-105 transition-transform object-cover"
                                />
                            </div>
                        </div>
                        <span className="text-xs text-slate-300 w-full truncate text-center font-medium">
                            {story.id === 'u1' ? 'Your Story' : story.user.name.split(' ')[0]}
                        </span>
                    </div>
                ))}
            </div>

            {/* Story Modal Viewer */}
            <AnimatePresence>
                {activeStory && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-0"
                    >
                        <button
                            onClick={() => setActiveStory(null)}
                            className="absolute top-4 right-4 sm:top-8 sm:right-8 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all z-10"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="relative w-full max-w-sm aspect-[9/16] bg-slate-900 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl"
                        >
                            <img src={activeStory.storyImage} alt="Story content" className="w-full h-full object-cover" />

                            {/* Overlay UI */}
                            <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/60 to-transparent p-4 flex items-center gap-3">
                                <img src={activeStory.user.avatar} alt={activeStory.user.name} className="w-10 h-10 rounded-full border border-white/20" />
                                <span className="text-white font-semibold shadow-sm">{activeStory.user.name}</span>
                                <span className="text-white/70 text-sm ml-auto">2h</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
