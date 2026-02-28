import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Minus } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { closeChat, sendMessage, receiveMessage } from './chatSlice';
import { initialUsers } from '../feed/mockData';

export const ChatWidget = () => {
    const dispatch = useAppDispatch();
    const { isOpen, activeContactId, messages } = useAppSelector(state => state.chat);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const activeUser = activeContactId ? initialUsers[activeContactId] : null;
    const currentMessages = activeContactId && messages[activeContactId] ? messages[activeContactId] : [];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [currentMessages]);

    const handleSend = () => {
        if (!inputValue.trim() || !activeContactId) return;

        dispatch(sendMessage({ contactId: activeContactId, text: inputValue }));
        setInputValue('');

        // Simulate incoming response after 1 second
        setTimeout(() => {
            const responses = [
                'That sounds great! 🔥',
                'I totally agree.',
                'Haha, wait what?',
                'Let me think about it.',
                'Sure thing, talk later!',
                'No way... really? 😱'
            ];
            const randomReply = responses[Math.floor(Math.random() * responses.length)];
            dispatch(receiveMessage({ contactId: activeContactId, text: randomReply }));
        }, 1000);
    };

    return (
        <AnimatePresence>
            {isOpen && activeUser && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 50, scale: 0.95 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="fixed bottom-0 right-4 sm:right-8 w-[320px] sm:w-[360px] bg-slate-900 border border-slate-800 rounded-t-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
                    style={{ height: '450px' }}
                >
                    {/* Header */}
                    <div className="bg-brand-500 p-3 sm:p-4 flex items-center justify-between text-white shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <img src={activeUser.avatar} alt={activeUser.name} className="w-10 h-10 rounded-full border border-white/20 object-cover bg-white" />
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-brand-500 rounded-full"></div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm leading-tight">{activeUser.name}</h3>
                                <p className="text-white/80 text-xs">Online</p>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <button onClick={() => dispatch(closeChat())} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                                <Minus className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-900/50">
                        {currentMessages.length === 0 && (
                            <div className="text-center text-slate-500 text-sm py-10">
                                Send a message to start chatting with {activeUser.name}
                            </div>
                        )}
                        {currentMessages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.isSender ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${msg.isSender
                                        ? 'bg-brand-500 text-white rounded-br-sm'
                                        : 'bg-slate-800 text-slate-200 rounded-bl-sm border border-slate-700'
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-slate-900 border-t border-slate-800 shrink-0">
                        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-full px-4 py-2 focus:outline-none focus:border-brand-500 transition-colors"
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim()}
                                className="bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:hover:bg-brand-500 text-white p-2.5 rounded-full transition-colors shrink-0 flex items-center justify-center"
                            >
                                <Send className="w-4 h-4 ml-0.5" />
                            </button>
                        </form>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
