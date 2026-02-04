import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Award, Search, CheckCircle2, AlertCircle, Clock, ExternalLink, Filter, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CertificationPortal = () => {
    const { users, certificationSlots } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');

    const trainees = users.filter(u => u.role === 'trainee');

    // Derived stats for the portal
    const filteredTrainees = trainees.filter(t =>
    (t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (t.id || "").toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'Eligible': return 'text-green-500 bg-green-500/10 border-green-500/20';
            case 'Pending': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
            case 'Ineligible': return 'text-red-500 bg-red-500/10 border-red-500/20';
            default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Award className="text-brand-orange" size={32} />
                        Certification Hub
                    </h1>
                    <p className="text-gray-400 mt-1">Track student eligibility for external technical certifications</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Student Name or ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 rounded-[2rem] border border-white/5 bg-gradient-to-br from-brand-orange/10 to-transparent">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Total Eligible</p>
                    <div className="flex items-end justify-between">
                        <h3 className="text-4xl font-black text-white">42</h3>
                        <div className="text-green-500 text-xs font-bold flex items-center gap-1">
                            <TrendingUp size={14} /> +12%
                        </div>
                    </div>
                </div>
                <div className="glass-card p-6 rounded-[2rem] border border-white/5">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Active Vouchers</p>
                    <div className="flex items-end justify-between">
                        <h3 className="text-4xl font-black text-white">18</h3>
                        <span className="text-gray-500 text-[10px] font-bold uppercase">Assigned</span>
                    </div>
                </div>
                <div className="glass-card p-6 rounded-[2rem] border border-white/5">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Pass Rate</p>
                    <div className="flex items-end justify-between">
                        <h3 className="text-4xl font-black text-brand-orange">94%</h3>
                        <span className="text-gray-500 text-[10px] font-bold uppercase">All Batches</span>
                    </div>
                </div>
            </div>

            {/* Trainee Eligibility Table */}
            <div className="glass-card rounded-[2.5rem] border border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Trainee</th>
                                <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Target Exam</th>
                                <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Mock Score</th>
                                <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Eligibility</th>
                                <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredTrainees.map((trainee) => (
                                <tr key={trainee.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange font-bold text-sm">
                                                {trainee.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-white mb-0.5">{trainee.name}</p>
                                                <p className="text-[10px] text-gray-500 font-bold uppercase">{trainee.enrolledCourse}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-sm font-medium text-gray-400">AWS Solutions Architect</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 h-2 bg-white/5 rounded-full overflow-hidden">
                                                <div className="h-full bg-brand-orange rounded-full" style={{ width: '85%' }} />
                                            </div>
                                            <span className="text-xs font-bold text-white">85%</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusColor('Eligible')}`}>
                                            Eligible
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <button className="flex items-center gap-2 text-[10px] font-black text-brand-orange uppercase tracking-widest hover:underline">
                                            Grant Voucher <CheckCircle2 size={14} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default CertificationPortal;
