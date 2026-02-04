import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBuddy = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: 'Hi there! I am ChatBuddy. I can help you with interview readiness, career advice, or technical concepts. What would you like to know?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const quickQuestions = [
        "Common Interview Questions?",
        "How to explain a Project?",
        "Salary Negotiation Tips",
        "What is REST API?"
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const getBotResponse = (text) => {
        const lowerText = text.toLowerCase();

        if (lowerText.includes('interview')) {
            return "For interviews, focus on DSA, your core tech stack credentials, and soft skills. Always use the STAR method (Situation, Task, Action, Result) to answer behavioral questions.";
        }
        if (lowerText.includes('project')) {
            return "When explaining a project, start with the 'Why', then the 'What' (Tech Stack), and finally the 'How' (Architecture & Challenges solved). Highlighting your specific contribution is key!";
        }
        if (lowerText.includes('salary')) {
            return "Research industry standards for your role and experience. Be confident but flexible. Instead of a single number, give a range based on your market research.";
        }
        if (lowerText.includes('rest') || lowerText.includes('api')) {
            return "REST (Representational State Transfer) is an architectural style for providing standards between computer systems on the web, making it easier for systems to communicate with each other.";
        }
        if (lowerText.includes('java')) {
            return "Java is a high-level, class-based, object-oriented programming language that is designed to have as few implementation dependencies as possible.";
        }
        if (lowerText.includes('react')) {
            return "React is a free and open-source front-end JavaScript library for building user interfaces based on components.";
        }
        return "That's an interesting topic! While I don't have a specific answer for that right now, I'd suggest focusing on the fundamentals. Can I help you with something else related to your course?";
    };

    const handleSend = (text) => {
        const userText = text || input;
        if (!userText.trim()) return;

        // Add User Message
        const newMessage = { id: Date.now(), sender: 'user', text: userText };
        setMessages(prev => [...prev, newMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate Bot Delay
        setTimeout(() => {
            const botResponseText = getBotResponse(userText);
            const botMessage = { id: Date.now() + 1, sender: 'bot', text: botResponseText };
            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] max-h-[800px] bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
            {/* Header */}
            <div className="bg-brand-orange/10 p-4 flex items-center gap-3 border-b border-brand-orange/10">
                <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center text-white">
                    <Bot size={24} />
                </div>
                <div>
                    <h2 className="font-bold dark:text-white">ChatBuddy AI</h2>
                    <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online
                    </p>
                </div>
                <div className="ml-auto">
                    <button onClick={() => setMessages([messages[0]])} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-500">
                        <RefreshCw size={18} />
                    </button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50 dark:bg-gray-900/50">
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-brand-orange/20 text-brand-orange'
                            }`}>
                            {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                        </div>
                        <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user'
                                ? 'bg-blue-600 text-white rounded-br-none shadow-md'
                                : 'bg-white dark:bg-gray-800 dark:text-gray-200 rounded-bl-none shadow-sm border border-gray-100 dark:border-gray-700'
                            }`}>
                            {msg.text}
                        </div>
                    </motion.div>
                ))}

                {isTyping && (
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0">
                            <Bot size={16} />
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-bl-none shadow-sm border border-gray-100 dark:border-gray-700 flex gap-1 items-center">
                            <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></span>
                            <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce animation-delay-200"></span>
                            <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce animation-delay-400"></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                {/* Quick Chips */}
                <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                    {quickQuestions.map((q, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleSend(q)}
                            className="whitespace-nowrap px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-700 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-brand-orange hover:text-white transition-colors"
                        >
                            {q}
                        </button>
                    ))}
                </div>

                <div className="flex gap-3">
                    <input
                        type="text"
                        placeholder="Type your message..."
                        className="flex-1 bg-gray-100 dark:bg-gray-900 border-0 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-orange outline-none dark:text-white"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button
                        onClick={() => handleSend()}
                        className="bg-brand-orange text-white p-3 rounded-xl hover:bg-brand-orange/90 transition-transform active:scale-95 disabled:opacity-50"
                        disabled={!input.trim()}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatBuddy;
