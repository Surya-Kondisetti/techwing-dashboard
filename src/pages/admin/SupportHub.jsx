import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { MessageSquare, Search, Filter, CheckCircle, Clock, AlertCircle, Trash2, Mail, User, ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const SupportHub = () => {
    const { supportTickets, updateTicketStatus, deleteTicket, addAuditLog } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');

    const filteredTickets = supportTickets.filter(t => {
        const matchesSearch = t.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
            t.user.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All' || t.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const handleResolve = (id, subject) => {
        updateTicketStatus(id, 'Resolved');
        addAuditLog({
            action: 'Support Ticket Resolved',
            user: 'Admin',
            details: `Ticket "#${id}: ${subject}" marked as resolved.`
        });
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <MessageSquare className="text-brand-orange" size={32} />
                        Support Command
                    </h1>
                    <p className="text-gray-400 mt-1">Manage and resolve queries from mentors and trainees</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search tickets..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Stats */}
                <div className="glass-card p-6 rounded-3xl border border-white/5 bg-brand-orange/5">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Total Open</p>
                    <h3 className="text-2xl font-black text-white">{supportTickets.filter(t => t.status === 'Open').length}</h3>
                </div>
                <div className="glass-card p-6 rounded-3xl border border-white/5">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Resolved Today</p>
                    <h3 className="text-2xl font-black text-white">12</h3>
                </div>
                <div className="glass-card p-6 rounded-3xl border border-white/5">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Avg Response</p>
                    <h3 className="text-2xl font-black text-white">45m</h3>
                </div>
                <div className="glass-card p-6 rounded-3xl border border-white/5">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Satisfaction</p>
                    <h3 className="text-2xl font-black text-white">98%</h3>
                </div>
            </div>

            <div className="glass-card rounded-[3rem] border border-white/5 overflow-hidden">
                <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                    <div className="flex gap-4">
                        {['All', 'Open', 'In Progress', 'Resolved'].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterStatus === status ? 'bg-brand-orange text-white' : 'text-gray-500 hover:text-white'}`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="divide-y divide-white/5">
                    <AnimatePresence mode='popLayout'>
                        {filteredTickets.map((ticket, idx) => (
                            <motion.div
                                key={ticket.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:bg-white/[0.01] transition-all"
                            >
                                <div className="flex items-start gap-6">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${ticket.priority === 'High' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-blue-500/10 border-blue-500/20 text-blue-500'
                                        }`}>
                                        <AlertCircle size={24} />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <h4 className="text-lg font-black text-white">{ticket.subject}</h4>
                                            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${ticket.status === 'Open' ? 'bg-green-500/10 text-green-500' : 'bg-gray-500/10 text-gray-500'
                                                }`}>
                                                {ticket.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
                                            <span className="flex items-center gap-1"><User size={14} /> {ticket.user} ({ticket.role})</span>
                                            <span className="flex items-center gap-1"><Clock size={14} /> {new Date(ticket.date).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    {ticket.status !== 'Resolved' && (
                                        <Button
                                            onClick={() => handleResolve(ticket.id, ticket.subject)}
                                            size="sm"
                                            className="bg-white text-black hover:bg-brand-orange hover:text-white rounded-xl text-[10px] h-10 px-6 uppercase tracking-widest font-black"
                                        >
                                            Mark Resolved
                                        </Button>
                                    )}
                                    <button
                                        onClick={() => deleteTicket(ticket.id)}
                                        className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default SupportHub;
