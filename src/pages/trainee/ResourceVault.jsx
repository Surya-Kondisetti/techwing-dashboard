import React, { useState } from 'react';
import { FolderOpen, FileText, Download, Search, Tag, Eye, ArrowDownCircle, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';

const ResourceVault = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTag, setActiveTag] = useState('All');

    const resources = [
        { id: 1, title: 'React Documentation (Offline)', size: '4.2 MB', type: 'PDF', tag: 'Core', date: '2026-01-20' },
        { id: 2, title: 'Tailwind CSS Cheat Sheet', size: '1.5 MB', type: 'IMG', tag: 'Styling', date: '2026-01-22' },
        { id: 3, title: 'Advanced JS Design Patterns', size: '8.1 MB', type: 'EPUB', tag: 'Adv JS', date: '2026-01-25' },
        { id: 4, title: 'MERN Stack Deployment Guide', size: '2.8 MB', type: 'PDF', tag: 'DevOps', date: '2026-02-01' },
        { id: 5, title: 'Database Normalization Notes', size: '1.2 MB', type: 'PDF', tag: 'Database', date: '2026-02-03' },
    ];

    const tags = ['All', 'Core', 'Styling', 'Adv JS', 'DevOps', 'Database'];

    const filteredResources = resources.filter(r => {
        const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTag = activeTag === 'All' || r.tag === activeTag;
        return matchesSearch && matchesTag;
    });

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white flex items-center gap-3 tracking-tighter">
                        <FolderOpen className="text-brand-orange" size={32} />
                        Knowledge Vault
                    </h1>
                    <p className="text-gray-400 mt-1 font-medium italic">Handpicked resources and academic courseware</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search resources..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-3 text-sm text-white focus:ring-2 focus:ring-brand-orange outline-none w-64 transition-all"
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap gap-3">
                {tags.map(tag => (
                    <button
                        key={tag}
                        onClick={() => setActiveTag(tag)}
                        className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${activeTag === tag ? 'bg-brand-orange border-brand-orange text-white shadow-glow shadow-brand-orange/20' : 'bg-white/5 border-white/10 text-gray-500 hover:text-white'
                            }`}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode='popLayout'>
                    {filteredResources.map((res, idx) => (
                        <motion.div
                            key={res.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className="glass-card p-8 rounded-[3rem] border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-[0.03] transition-opacity pointer-events-none">
                                <FileText size={100} />
                            </div>

                            <div className="flex items-start justify-between mb-8">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-brand-orange">
                                    <FileText size={24} />
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">{res.type}</p>
                                    <p className="text-[10px] font-bold text-gray-400">{res.size}</p>
                                </div>
                            </div>

                            <h3 className="text-xl font-black text-white mb-2 tracking-tight group-hover:text-brand-orange transition-colors">{res.title}</h3>
                            <div className="flex items-center gap-3 mb-8">
                                <Tag size={12} className="text-gray-500" />
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{res.tag}</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Button className="flex-1 bg-white/5 border border-white/10 h-12 text-[9px] font-black uppercase tracking-widest hover:bg-brand-orange hover:text-white transition-all">
                                    <Eye size={14} className="mr-2" /> Preview
                                </Button>
                                <Button className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center p-0 hover:bg-green-500 hover:text-white transition-all">
                                    <Download size={18} />
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Featured Section */}
            <div className="mt-16 glass-card p-12 rounded-[4rem] border border-white/5 bg-gradient-to-br from-brand-orange/10 to-transparent relative overflow-hidden">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-orange/20 blur-[120px] rounded-full pointer-events-none" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                    <div className="space-y-4 max-w-xl">
                        <div className="flex items-center gap-3 text-brand-orange font-black text-[10px] uppercase tracking-[0.3em]">
                            <Star size={14} /> Recommended for you
                        </div>
                        <h2 className="text-4xl font-black text-white tracking-tighter">System Design Mastery Bundle</h2>
                        <p className="text-gray-400 font-medium leading-relaxed">Elevate your architectural skills with our exclusive 12-part series on building scalable distributed systems.</p>
                        <Button className="bg-brand-orange h-14 px-10 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                            Access Pack <ArrowDownCircle size={16} className="ml-2" />
                        </Button>
                    </div>
                    <div className="shrink-0">
                        <div className="w-64 h-64 bg-white/5 rounded-[3rem] border border-white/10 rotate-6 flex items-center justify-center relative shadow-2xl">
                            <FileText size={80} className="text-brand-orange opacity-50" />
                            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-orange rounded-[2rem] flex items-center justify-center text-white font-black text-2xl shadow-glow shadow-brand-orange/30">
                                12+
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResourceVault;
