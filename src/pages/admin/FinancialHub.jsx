import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { DollarSign, Search, Filter, TrendingUp, CheckCircle, Clock, AlertCircle, Download, CreditCard, Wallet, ArrowUpRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const FinancialHub = () => {
    const { users, updateUser, addAuditLog } = useData();
    const [view, setView] = useState('trainees'); // 'trainees' or 'mentors'
    const [searchTerm, setSearchTerm] = useState('');

    const activeUsers = users.filter(u => view === 'trainees' ? u.role === 'trainee' : u.role === 'mentor');
    const filteredUsers = activeUsers.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAction = (userId, userName, currentStatus, type) => {
        const newStatus = currentStatus === 'Paid' ? 'Pending' : 'Paid';
        const field = type === 'trainee' ? 'feeStatus' : 'payrollStatus';
        updateUser(userId, { [field]: newStatus });

        addAuditLog({
            action: `${type === 'trainee' ? 'Fee' : 'Payroll'} Status Updated`,
            user: 'Admin',
            details: `Updated ${userName} to ${newStatus}`
        });
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <DollarSign className="text-brand-orange" size={32} />
                        Financial Command
                    </h1>
                    <p className="text-gray-400 mt-1">Manage trainee tuition and mentor compensation</p>
                </div>
                <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10">
                    <button
                        onClick={() => setView('trainees')}
                        className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${view === 'trainees' ? 'bg-brand-orange text-white' : 'text-gray-500 hover:text-white'}`}
                    >
                        Trainee Fees
                    </button>
                    <button
                        onClick={() => setView('mentors')}
                        className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${view === 'mentors' ? 'bg-brand-orange text-white' : 'text-gray-500 hover:text-white'}`}
                    >
                        Mentor Payroll
                    </button>
                </div>
            </div>

            {/* Financial Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-gradient-to-br from-green-500/10 to-transparent">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-2xl bg-green-500/20 text-green-500"><Wallet size={24} /></div>
                        <span className="text-green-500 text-[10px] font-black flex items-center gap-1 bg-green-500/10 px-2 py-1 rounded-lg">
                            <TrendingUp size={12} /> +12%
                        </span>
                    </div>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Total Revenue</p>
                    <h3 className="text-3xl font-black text-white">₹14,50,000</h3>
                </div>
                <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-gradient-to-br from-brand-orange/10 to-transparent">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-2xl bg-brand-orange/20 text-brand-orange"><CreditCard size={24} /></div>
                        <span className="text-brand-orange text-[10px] font-black flex items-center gap-1 bg-brand-orange/10 px-2 py-1 rounded-lg">
                            <Clock size={12} /> 24 New
                        </span>
                    </div>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Pending Fees</p>
                    <h3 className="text-3xl font-black text-white">₹3,20,000</h3>
                </div>
                <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-gradient-to-br from-blue-500/10 to-transparent">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-500"><ArrowUpRight size={24} /></div>
                        <span className="text-blue-500 text-[10px] font-black flex items-center gap-1 bg-blue-500/10 px-2 py-1 rounded-lg">
                            Cycle End
                        </span>
                    </div>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Mentor Payouts</p>
                    <h3 className="text-3xl font-black text-white">₹8,45,000</h3>
                </div>
            </div>

            <div className="glass-card rounded-[3rem] border border-white/5 overflow-hidden">
                <div className="p-8 border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <h2 className="text-xl font-bold text-white uppercase tracking-tight">
                        {view === 'trainees' ? 'Trainee Fee Registry' : 'Mentor Compensation List'}
                    </h2>
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Find by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Entity</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Course/Specialization</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Status</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredUsers.map((u) => {
                                const status = view === 'trainees' ? (u.feeStatus || 'Pending') : (u.payrollStatus || 'Pending');
                                return (
                                    <tr key={u.id} className="hover:bg-white/[0.02] transition-all group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange font-bold">
                                                    {u.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-white">{u.name}</p>
                                                    <p className="text-[10px] text-gray-500 font-medium">{u.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">
                                                {view === 'trainees' ? u.enrolledCourse : (u.specialization || 'Lead Mentor')}
                                            </p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${status === 'Paid' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-brand-orange/10 text-brand-orange border-brand-orange/20'
                                                }`}>
                                                {status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button
                                                onClick={() => handleAction(u.id, u.name, status, view === 'trainees' ? 'trainee' : 'mentor')}
                                                className={`p-2 rounded-xl transition-all ${status === 'Paid' ? 'text-gray-600 hover:text-brand-orange' : 'text-brand-orange hover:bg-brand-orange/10'
                                                    }`}
                                            >
                                                {status === 'Paid' ? <Clock size={20} /> : <CheckCircle size={20} />}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default FinancialHub;
