import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Bell, Search, Filter, Mail, Send, Trash2, Clock, CheckCircle, Info, AlertTriangle, Megaphone } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationHub = () => {
    const { notifications, addNotification, addAuditLog } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');

    const filteredNotifs = notifications.filter(n => {
        const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            n.message.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter === 'All' || n.type === typeFilter;
        return matchesSearch && matchesType;
    });

    const [isComposeOpen, setIsComposeOpen] = useState(false);
    const [newNotif, setNewNotif] = useState({ title: '', message: '', type: 'info' });

    const handleSend = (e) => {
        e.preventDefault();
        addNotification(newNotif);
        addAuditLog({
            action: 'System Alert Sent',
            user: 'Admin',
            details: `Notification "${newNotif.title}" broadcasted.`
        });
        setIsComposeOpen(false);
        setNewNotif({ title: '', message: '', type: 'info' });
    };

    const getIcon = (type) => {
        switch (type) {
            case 'info': return <Info size={18} className="text-blue-500" />;
            case 'warning': return <AlertTriangle size={18} className="text-orange-500" />;
            case 'success': return <CheckCircle size={18} className="text-green-500" />;
            default: return <Bell size={18} className="text-brand-orange" />;
        }
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Bell className="text-brand-orange" size={32} />
                        Notification Engine
                    </h1>
                    <p className="text-gray-400 mt-1">Manage global alerts, emails, and system-wide messaging</p>
                </div>
                <Button
                    onClick={() => setIsComposeOpen(true)}
                    className="bg-brand-orange px-8 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 shadow-glow shadow-brand-orange/20"
                >
                    <Send size={18} /> Compose Broadcast
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Control Panel */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-white/[0.02]">
                        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6">Filter Alerts</h3>
                        <div className="space-y-2">
                            {['All', 'info', 'warning', 'success'].map(type => (
                                <button
                                    key={type}
                                    onClick={() => setTypeFilter(type)}
                                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${typeFilter === type ? 'bg-brand-orange text-white' : 'text-gray-500 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    <span className="text-[10px] font-black uppercase tracking-widest">{type}</span>
                                    {typeFilter === type && <CheckCircle size={14} />}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-gradient-to-br from-blue-500/10 to-transparent">
                        <Megaphone className="text-blue-500 mb-4" size={24} />
                        <h4 className="text-sm font-black text-white mb-2 uppercase tracking-wide">Email Automation</h4>
                        <p className="text-[10px] text-gray-500 font-medium leading-relaxed mb-6">Automated welcome emails and attendance reminders are currently running.</p>
                        <Button variant="outline" className="w-full border-white/10 text-[9px] uppercase tracking-widest h-12">Configure SMTP</Button>
                    </div>
                </div>

                {/* Notification List */}
                <div className="lg:col-span-3">
                    <div className="glass-card rounded-[3rem] border border-white/5 overflow-hidden">
                        <div className="p-8 border-b border-white/5 flex items-center justify-between">
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    type="text"
                                    placeholder="Find message..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-sm text-white focus:ring-2 focus:ring-brand-orange outline-none"
                                />
                            </div>
                            <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Showing {filteredNotifs.length} records</span>
                        </div>

                        <div className="divide-y divide-white/5">
                            <AnimatePresence mode='popLayout'>
                                {filteredNotifs.map((n, idx) => (
                                    <motion.div
                                        key={n.id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="p-8 flex items-start gap-6 group hover:bg-white/[0.01] transition-all"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                            {getIcon(n.type)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className="text-white font-bold truncate pr-4">{n.title}</h4>
                                                <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-2">
                                                    <Clock size={12} /> {new Date(n.date).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-400 font-medium leading-relaxed">{n.message}</p>
                                        </div>
                                        <button className="p-2 rounded-xl text-gray-700 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                                            <Trash2 size={18} />
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* Compose Modal */}
            <AnimatePresence>
                {isComposeOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            className="w-full max-w-2xl glass-card rounded-[3rem] border border-white/10 overflow-hidden"
                        >
                            <div className="p-10 border-b border-white/5 bg-white/[0.02]">
                                <h3 className="text-2xl font-black text-white">Broadcast Message</h3>
                                <p className="text-xs text-gray-500 font-medium">Sends an instant push notification to all logged-in users.</p>
                            </div>

                            <form onSubmit={handleSend} className="p-10 space-y-6">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-4">Subject Title</label>
                                    <input
                                        type="text"
                                        required
                                        value={newNotif.title}
                                        onChange={(e) => setNewNotif({ ...newNotif, title: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm focus:ring-2 focus:ring-brand-orange outline-none"
                                        placeholder="e.g. Schedule Update"
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-4">Alert Message</label>
                                    <textarea
                                        required
                                        value={newNotif.message}
                                        onChange={(e) => setNewNotif({ ...newNotif, message: e.target.value })}
                                        className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-6 text-white text-sm focus:ring-2 focus:ring-brand-orange outline-none resize-none"
                                        placeholder="Content of the notification..."
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-4">Priority Level</label>
                                        <select
                                            value={newNotif.type}
                                            onChange={(e) => setNewNotif({ ...newNotif, type: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm focus:ring-2 focus:ring-brand-orange outline-none appearance-none"
                                        >
                                            <option value="info">Information (Blue)</option>
                                            <option value="warning">Warning (Orange)</option>
                                            <option value="success">Success (Green)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-6">
                                    <Button type="button" onClick={() => setIsComposeOpen(false)} variant="outline" className="flex-1 border-white/10 text-[10px] h-14 uppercase tracking-widest">Discard</Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange text-[10px] h-14 uppercase tracking-widest font-black">Launch Alert</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationHub;
