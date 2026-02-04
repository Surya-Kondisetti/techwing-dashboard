import React from 'react';
import { CreditCard, Download, TrendingUp, DollarSign, Calendar, ShieldCheck } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';

const MentorPayroll = () => {
    const payslips = [
        { id: 1, month: 'January 2026', amount: '₹ 85,000', status: 'Paid', date: '2026-02-01' },
        { id: 2, month: 'December 2025', amount: '₹ 82,500', status: 'Paid', date: '2026-01-01' },
        { id: 3, month: 'November 2025', amount: '₹ 80,000', status: 'Paid', date: '2025-12-01' },
    ];

    const stats = [
        { label: 'Total Earnings', value: '₹ 2,47,500', icon: DollarSign, color: 'orange' },
        { label: 'Active Projects', value: '4', icon: TrendingUp, color: 'blue' },
        { label: 'Next Payout', value: "01 Mar, '26", icon: Calendar, color: 'purple' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <CreditCard className="text-brand-orange" size={32} />
                        Payroll & Earnings
                    </h1>
                    <p className="text-gray-400 mt-1">Manage your payouts and financial documents</p>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-2xl">
                    <ShieldCheck className="text-green-500" size={18} />
                    <span className="text-xs font-bold text-green-500 uppercase tracking-widest text-[10px]">Verified Account</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-[#0A0A0B] border border-white/5 rounded-[2rem] p-8 flex items-center gap-6"
                    >
                        <div className={`w-14 h-14 rounded-2xl bg-brand-${stat.color === 'orange' ? 'orange' : stat.color + '-500'}/10 flex items-center justify-center text-brand-${stat.color === 'orange' ? 'orange' : stat.color + '-500'}`}>
                            <stat.icon size={28} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                            <p className="text-2xl font-black text-white">{stat.value}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Bank Details */}
                <div className="lg:col-span-1">
                    <div className="bg-[#1A1A1D] border border-white/5 rounded-[2.5rem] p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
                            <CreditCard size={120} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-8">Registered Bank</h3>
                        <div className="space-y-6 relative z-10">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Bank Name</p>
                                <p className="text-white font-bold">HDFC Bank Limited</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Account Number</p>
                                <p className="text-white font-bold font-mono">XXXX XXXX 5678</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">IFSC Code</p>
                                <p className="text-white font-bold font-mono">HDFC0001234</p>
                            </div>
                            <Button variant="outline" className="w-full mt-4 !rounded-2xl border-white/10 hover:bg-white/5">
                                Update Bank Details
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Payslip History */}
                <div className="lg:col-span-2">
                    <div className="bg-[#0A0A0B] border border-white/5 rounded-[2.5rem] overflow-hidden">
                        <div className="p-8 border-b border-white/5 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-white">Payslip History</h3>
                            <span className="text-xs text-brand-orange font-bold uppercase tracking-widest">Financial Year 2025-26</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                    <tr>
                                        <th className="px-8 py-4">Billing Month</th>
                                        <th className="px-8 py-4">Total Payout</th>
                                        <th className="px-8 py-4">Status</th>
                                        <th className="px-8 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {payslips.map((slip) => (
                                        <tr key={slip.id} className="hover:bg-white/[0.02] transition-colors group">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-brand-orange group-hover:bg-brand-orange/10 transition-all">
                                                        <Calendar size={18} />
                                                    </div>
                                                    <span className="text-sm font-bold text-white tracking-tight">{slip.month}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-sm font-black text-white">{slip.amount}</td>
                                            <td className="px-8 py-6">
                                                <span className="px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded-full text-[10px] font-black uppercase tracking-wider">
                                                    {slip.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button className="p-3 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-xl transition-all group/btn">
                                                    <Download size={18} className="group-hover/btn:-translate-y-0.5 transition-transform" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MentorPayroll;
