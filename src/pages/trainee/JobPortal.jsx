import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Briefcase, MapPin, DollarSign, Search, Filter, Globe, ArrowRight, Bookmark, ShieldCheck, Sparkles } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const JobPortal = () => {
    const { jobs } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Tech', 'Marketing', 'Design', 'Sales'];

    const filteredJobs = jobs.filter(j => {
        const matchesSearch = j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            j.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'All' || j.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white flex items-center gap-3 tracking-tighter">
                        <Briefcase className="text-brand-orange" size={32} />
                        Career Portal
                    </h1>
                    <p className="text-gray-400 mt-1 font-medium italic">Exclusive opportunities for TechWing graduates</p>
                </div>
                <div className="flex items-center gap-4">
                    <span className="px-4 py-2 bg-brand-orange/10 text-brand-orange text-[10px] font-black uppercase tracking-widest rounded-full border border-brand-orange/20 flex items-center gap-2">
                        <ShieldCheck size={14} /> Verified Partner
                    </span>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 space-y-4">
                    <div className="glass-card p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                        <h3 className="text-[10px] font-black text-white uppercase tracking-widest mb-4">Quick Search</h3>
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                            <input
                                type="text"
                                placeholder="Job title or company..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-black/40 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-sm text-white focus:ring-2 focus:ring-brand-orange outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                        <h3 className="text-[10px] font-black text-white uppercase tracking-widest mb-4">Category</h3>
                        <div className="flex flex-wrap gap-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-brand-orange text-white' : 'bg-white/5 text-gray-500 hover:text-white'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-gradient-to-br from-blue-500/10 to-transparent">
                        <Sparkles className="text-blue-500 mb-4" size={24} />
                        <h4 className="text-sm font-black text-white mb-2 uppercase tracking-wide">AI Multiplier</h4>
                        <p className="text-[10px] text-gray-500 font-medium leading-relaxed mb-6">Our AI predicts you are a 94% match for these roles based on your recent project scores.</p>
                        <Button variant="outline" className="w-full border-white/10 text-[9px] uppercase tracking-widest h-12">Analyze Profile</Button>
                    </div>
                </div>

                <div className="lg:col-span-3 space-y-6">
                    <AnimatePresence mode='popLayout'>
                        {filteredJobs.map((job, idx) => (
                            <motion.div
                                key={job.id}
                                layout
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-[0.03] transition-opacity pointer-events-none">
                                    <Briefcase size={120} />
                                </div>

                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl font-black text-brand-orange shrink-0">
                                        {job.company[0]}
                                    </div>
                                    <div className="flex-1 space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-2xl font-black text-white group-hover:text-brand-orange transition-colors tracking-tight">{job.title}</h3>
                                                <p className="text-gray-400 font-bold text-sm tracking-tight">{job.company}</p>
                                            </div>
                                            <button className="p-3 rounded-2xl bg-white/5 text-gray-600 hover:text-brand-orange transition-all">
                                                <Bookmark size={20} />
                                            </button>
                                        </div>

                                        <div className="flex flex-wrap gap-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                            <span className="flex items-center gap-2"><MapPin size={14} className="text-brand-orange" /> {job.location}</span>
                                            <span className="flex items-center gap-2"><DollarSign size={14} className="text-green-500" /> {job.salary}</span>
                                            <span className="flex items-center gap-2"><Globe size={14} className="text-blue-500" /> Full Time</span>
                                            <span className={`px-2 py-0.5 rounded ${job.status === 'Hot' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
                                                {job.status}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="md:self-center">
                                        <Button className="bg-brand-orange px-10 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-glow shadow-brand-orange/20 transition-all hover:scale-105">
                                            Apply Now <ArrowRight size={16} className="ml-2" />
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default JobPortal;
