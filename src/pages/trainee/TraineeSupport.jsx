import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { MessageSquare, Send, Search, Clock, CheckCircle, AlertCircle, Plus, RefreshCw, Bot } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const TraineeSupport = () => {
    const { supportTickets, addNotification, addAuditLog } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isComposeOpen, setIsComposeOpen] = useState(false);
    const [newTicket, setNewTicket] = useState({ subject: '', message: '', priority: 'Medium' });

    // Filter tickets for the "current trainee" (mocked)
    const myTickets = supportTickets; // In real app, filter by userId

    const handleSend = (e) => {
        e.preventDefault();
        // Mock adding ticket
        addNotification({
            title: 'Ticket Raised',
            message: `Your ticket regarding "${newTicket.subject}" has been received.`,
            type: 'info'
        });
        addAuditLog({
            action: 'Support Ticket Raised',
            user: 'Trainee',
            details: newTicket.subject
        });
        setIsComposeOpen(false);
        setNewTicket({ subject: '', message: '', priority: 'Medium' });
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white flex items-center gap-3 tracking-tighter">
                        <MessageSquare className="text-brand-orange" size={32} />
                        Help Center
                    </h1>
                    <p className="text-gray-400 mt-1 font-medium italic">Direct support line to your mentors and technical team</p>
                </div>
                <Button
                    onClick={() => setIsComposeOpen(true)}
                    className="bg-brand-orange px-8 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 shadow-glow shadow-brand-orange/20"
                >
                    <Plus size={18} /> New Support Ticket
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* AI Assistant Card */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-gradient-to-br from-indigo-500/20 to-transparent flex flex-col items-center text-center group">
                        <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-500 mb-6 group-hover:scale-110 transition-transform">
                            <Bot size={40} />
                        </div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">Neural Support</h3>
                        <p className="text-[10px] text-gray-500 font-medium leading-relaxed mb-6">Our AI is ready to help with syntax errors and deployment issues 24/7.</p>
                        <Button variant="outline" className="w-full border-white/10 text-[9px] uppercase tracking-widest h-12">Start AI Chat</Button>
                    </div>

                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-white/[0.02]">
                        <h3 className="text-[10px] font-black text-white uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Standard Response Times</h3>
                        <div className="space-y-4">
                            <ResponseMetric label="High Priority" time="2 Hours" color="red" />
                            <ResponseMetric label="Medium Priority" time="8 Hours" color="orange" />
                            <ResponseMetric label="Standard" time="24 Hours" color="blue" />
                        </div>
                    </div>
                </div>

                {/* Ticket List */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="glass-card rounded-[3rem] border border-white/5 overflow-hidden">
                        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                            <h2 className="text-xl font-black text-white uppercase tracking-tight">Active Inquiries</h2>
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest leading-none pr-4 border-r border-white/10 flex items-center gap-2">
                                    <Clock size={12} /> Live Updates
                                </span>
                                <button className="text-gray-600 hover:text-white transition-colors"><RefreshCw size={16} /></button>
                            </div>
                        </div>

                        <div className="divide-y divide-white/5">
                            {myTickets.map((t, idx) => (
                                <motion.div
                                    key={t.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="p-8 flex items-center justify-between group hover:bg-white/[0.01] transition-all cursor-pointer"
                                >
                                    <div className="flex items-center gap-6">
                                        <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 ${t.status === 'Resolved' ? 'text-green-500' : 'text-orange-500'
                                            }`}>
                                            {t.status === 'Resolved' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-white mb-1 group-hover:text-brand-orange transition-colors">{t.subject}</h4>
                                            <div className="flex items-center gap-4">
                                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">ID: #TK-{t.id}</span>
                                                <span className="w-1 h-1 rounded-full bg-gray-800" />
                                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Type: {t.type}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${t.status === 'Resolved' ? 'text-green-500' : 'text-orange-500 animate-pulse'
                                            }`}>{t.status}</div>
                                        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{new Date(t.date).toLocaleDateString()}</p>
                                    </div>
                                </motion.div>
                            ))}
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
                            className="w-full max-w-2xl glass-card rounded-[3.5rem] border border-white/10 overflow-hidden"
                        >
                            <div className="p-10 border-b border-white/5 bg-white/[0.02]">
                                <h3 className="text-2xl font-black text-white uppercase tracking-tight">Open Support Request</h3>
                                <p className="text-xs text-gray-500 font-medium">Describe your issue in detail for faster resolution.</p>
                            </div>

                            <form onSubmit={handleSend} className="p-10 space-y-6">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-4">Inquiry Subject</label>
                                    <input
                                        type="text"
                                        required
                                        value={newTicket.subject}
                                        onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm focus:ring-2 focus:ring-brand-orange outline-none"
                                        placeholder="e.g. Broken links in Lesson 4"
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-4">Detailed Description</label>
                                    <textarea
                                        required
                                        value={newTicket.message}
                                        onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })}
                                        className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-6 text-white text-sm focus:ring-2 focus:ring-brand-orange outline-none resize-none"
                                        placeholder="Explain what's happening..."
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-4">Criticality</label>
                                        <select
                                            value={newTicket.priority}
                                            onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm focus:ring-2 focus:ring-brand-orange outline-none appearance-none"
                                        >
                                            <option value="High">High (Immediate)</option>
                                            <option value="Medium">Medium (Regular)</option>
                                            <option value="Low">Low (Feedback)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-6">
                                    <Button type="button" onClick={() => setIsComposeOpen(false)} variant="outline" className="flex-1 border-white/10 text-[10px] h-14 uppercase tracking-widest">Cancel</Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange text-[10px] h-14 uppercase tracking-widest font-black">Submit Inquiry</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

const ResponseMetric = ({ label, time, color }) => (
    <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-gray-500">{label}</span>
        <span className={`text-[10px] font-black uppercase text-${color}-500`}>{time}</span>
    </div>
);

export default TraineeSupport;
