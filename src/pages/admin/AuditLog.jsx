import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Shield, Search, Filter, History, User, Activity, Globe, Zap, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AuditLog = () => {
    const { auditLogs } = useData();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredLogs = auditLogs.filter(log =>
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.user.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getIcon = (action) => {
        if (action.includes('User')) return <User className="text-blue-500" />;
        if (action.includes('Course') || action.includes('Curriculum')) return <Globe className="text-green-500" />;
        if (action.includes('Fee') || action.includes('Payroll')) return <Zap className="text-brand-orange" />;
        return <Activity className="text-gray-500" />;
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <History className="text-brand-orange" size={32} />
                        Platform Audit Logs
                    </h1>
                    <p className="text-gray-400 mt-1">Real-time tracking of administrative and system actions</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                        type="text"
                        placeholder="Filter by action or user..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full md:w-80 bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange"
                    />
                </div>
            </div>

            <div className="glass-card rounded-[3rem] border border-white/5 overflow-hidden">
                <div className="p-8 border-b border-white/5 flex items-center gap-4 bg-white/[0.02]">
                    <Shield className="text-brand-orange" size={24} />
                    <h2 className="text-xl font-bold text-white uppercase tracking-tight">System Events</h2>
                    <span className="ml-auto text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Showing {filteredLogs.length} recent entries</span>
                </div>

                <div className="flex flex-col">
                    <AnimatePresence mode='popLayout'>
                        {filteredLogs.map((log, idx) => (
                            <motion.div
                                key={log.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="p-8 flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 hover:bg-white/[0.02] transition-all gap-6"
                            >
                                <div className="flex items-center gap-8">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                                        {getIcon(log.action)}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <h4 className="text-lg font-black text-white">{log.action}</h4>
                                            <span className="px-2 py-0.5 rounded-md bg-white/5 text-[9px] font-bold text-brand-orange uppercase tracking-[0.2em]">Live</span>
                                        </div>
                                        <p className="text-sm text-gray-400 font-medium max-w-lg">{log.details}</p>
                                    </div>
                                </div>

                                <div className="flex flex-col md:items-end gap-2 shrink-0">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                                            <User size={12} />
                                        </div>
                                        <span className="text-xs font-black text-white uppercase tracking-widest">{log.user}</span>
                                    </div>
                                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">{new Date(log.date).toLocaleString()}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="p-10 text-center border-t border-white/5">
                    <button className="text-[10px] font-black text-gray-500 hover:text-white uppercase tracking-[0.3em] transition-all flex items-center gap-4 mx-auto">
                        <ArrowDown size={14} /> Load Archive Logs
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuditLog;
