import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { MessageSquare, Star, Search, Filter, Calendar, MessageCircle, TrendingUp, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FeedbackManagement = () => {
    const { traineeFeedback } = useData();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredFeedback = traineeFeedback.filter(f =>
        f.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.comment.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const averageRating = (traineeFeedback.reduce((acc, f) => acc + f.rating, 0) / traineeFeedback.length).toFixed(1);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <MessageSquare className="text-brand-orange" size={32} />
                        Student Feedback
                    </h1>
                    <p className="text-gray-400 mt-1">Monitor trainee sentiments and improve session quality</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search feedback..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                </div>
            </div>

            {/* Performance Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-2 glass-card p-8 rounded-[3rem] border border-white/5 bg-gradient-to-br from-brand-orange/10 to-transparent flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Mentor Quality Score</p>
                        <div className="flex items-center gap-4">
                            <h3 className="text-5xl font-black text-white">{averageRating}</h3>
                            <div className="flex flex-col">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} className={i < Math.round(averageRating) ? 'text-brand-orange fill-brand-orange' : 'text-gray-700'} />
                                    ))}
                                </div>
                                <span className="text-[10px] font-bold text-brand-orange mt-1 uppercase tracking-widest">Based on {traineeFeedback.length} reviews</span>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hidden sm:block">
                        <TrendingUp size={40} className="text-brand-orange" />
                    </div>
                </div>

                <div className="glass-card p-6 rounded-[2.5rem] border border-white/5 flex flex-col justify-center">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Weekly Growth</p>
                    <h4 className="text-3xl font-black text-white">+0.4</h4>
                    <span className="text-xs font-bold text-green-500 mt-1 italic">Improving</span>
                </div>

                <div className="glass-card p-6 rounded-[2.5rem] border border-white/5 flex flex-col justify-center">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Participation</p>
                    <h4 className="text-3xl font-black text-white">88%</h4>
                    <span className="text-xs font-bold text-gray-500 mt-1 uppercase">Response Rate</span>
                </div>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                <AnimatePresence mode='popLayout'>
                    {filteredFeedback.map((f) => (
                        <motion.div
                            key={f.id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="break-inside-avoid glass-card p-8 rounded-[3rem] border border-white/5 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none group-hover:scale-110 transition-transform">
                                <Quote size={60} className="text-brand-orange" />
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange font-bold text-lg">
                                    {f.student.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-white leading-none mb-1">{f.student}</h4>
                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={10} className={i < f.rating ? 'text-brand-orange fill-brand-orange' : 'text-gray-700'} />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <p className="text-gray-400 text-sm italic font-medium leading-relaxed relative z-10">"{f.comment}"</p>

                            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                    <Calendar size={12} /> {f.date}
                                </div>
                                <button className="p-2 text-gray-700 hover:text-white transition-colors">
                                    <MessageCircle size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default FeedbackManagement;
