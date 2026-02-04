import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { Megaphone, Plus, Search, Trash2, Clock, Globe, ShieldAlert, X } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { motion, AnimatePresence } from 'framer-motion';

const Announcements = () => {
    const { announcements, addAnnouncement, deleteAnnouncement, courses } = useData();
    const { user } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        message: '',
        targetBatch: 'All Batches',
        priority: 'Normal'
    });

    const batchOptions = [
        { value: 'All Batches', label: 'All Batches' },
        ...courses.map(c => ({ value: c.title, label: c.title }))
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        addAnnouncement({
            id: Date.now(),
            ...formData,
            author: user?.name || 'Mentor',
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        setIsModalOpen(false);
        setFormData({ title: '', message: '', targetBatch: 'All Batches', priority: 'Normal' });
    };

    const filteredAnnouncements = announcements.filter(a =>
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.message.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Megaphone className="text-brand-orange" size={32} />
                        Announcement Center
                    </h1>
                    <p className="text-gray-400 mt-1">Broadcast important updates to your student batches</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search broadcasts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="bg-brand-orange hover:bg-brand-orange/90">
                        <Plus size={20} />
                        New Broadcast
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <AnimatePresence mode='popLayout'>
                    {filteredAnnouncements.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={`glass-card p-6 rounded-[2rem] border-l-4 transition-all hover:shadow-glow ${item.priority === 'High' ? 'border-l-red-500' : 'border-l-brand-orange'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-xl ${item.priority === 'High' ? 'bg-red-500/10 text-red-500' : 'bg-brand-orange/10 text-brand-orange'}`}>
                                        {item.priority === 'High' ? <ShieldAlert size={20} /> : <Globe size={20} />}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{item.title}</h3>
                                        <div className="flex items-center gap-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">
                                            <span>{item.author}</span>
                                            <span>•</span>
                                            <span>{item.targetBatch}</span>
                                            <span>•</span>
                                            <span className="flex items-center gap-1"><Clock size={10} /> {item.date} at {item.time}</span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => deleteAnnouncement(item.id)}
                                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.message}</p>
                            {item.priority === 'High' && (
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-[10px] font-black uppercase tracking-widest">
                                    Urgent Notice
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>

                {filteredAnnouncements.length === 0 && (
                    <div className="py-20 text-center glass rounded-[3rem] border-dashed border-white/10">
                        <Megaphone size={48} className="mx-auto text-gray-700 mb-4 opacity-20" />
                        <p className="text-gray-500 font-bold uppercase tracking-[0.2em]">No announcements found</p>
                    </div>
                )}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-[#0A0A0B] border border-white/10 rounded-[2.5rem] w-full max-w-xl relative z-10 overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-brand-orange/10 to-transparent">
                                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                    <Megaphone size={24} className="text-brand-orange" />
                                    New Broadcast
                                </h2>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white"><X size={24} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <Input
                                    label="Subject Title"
                                    placeholder="e.g. Workshop Rescheduling"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <Select
                                        label="Target Batch"
                                        options={batchOptions}
                                        value={formData.targetBatch}
                                        onChange={e => setFormData({ ...formData, targetBatch: e.target.value })}
                                    />
                                    <Select
                                        label="Priority Level"
                                        options={[
                                            { value: 'Normal', label: 'Normal' },
                                            { value: 'High', label: 'High Priority' }
                                        ]}
                                        value={formData.priority}
                                        onChange={e => setFormData({ ...formData, priority: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 ml-1">Message Content</label>
                                    <textarea
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange h-32 resize-none"
                                        placeholder="Type your message here..."
                                        value={formData.message}
                                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="pt-4 flex gap-4">
                                    <Button onClick={() => setIsModalOpen(false)} type="button" variant="outline" className="flex-1">Cancel</Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange">Post Announcement</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Announcements;
