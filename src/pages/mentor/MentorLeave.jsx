import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { FileText, Plus, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { motion, AnimatePresence } from 'framer-motion';

const MentorLeave = () => {
    const { user } = useAuth();
    const { mentorLeaves, addMentorLeave } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        startDate: '',
        endDate: '',
        type: 'Sick Leave',
        reason: ''
    });

    const leaveTypes = [
        { value: 'Sick Leave', label: 'Sick Leave' },
        { value: 'Casual Leave', label: 'Casual Leave' },
        { value: 'Emergency', label: 'Emergency' },
        { value: 'Other', label: 'Other' }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        const newLeave = {
            id: Date.now(),
            mentorId: user.id,
            mentorName: user.name,
            appliedAt: new Date().toISOString(),
            status: 'Pending',
            ...formData
        };
        addMentorLeave(newLeave);
        setIsModalOpen(false);
        setFormData({ startDate: '', endDate: '', type: 'Sick Leave', reason: '' });
    };

    // Filter leaves for the current mentor
    const myLeaves = mentorLeaves.filter(l => l.mentorId === user?.id);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Approved': return 'bg-green-500/10 text-green-500 border-green-500/20';
            case 'Rejected': return 'bg-red-500/10 text-red-500 border-red-500/20';
            default: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Approved': return <CheckCircle2 size={14} />;
            case 'Rejected': return <XCircle size={14} />;
            default: return <Clock size={14} />;
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <FileText className="text-brand-orange" size={32} />
                        Leave Management
                    </h1>
                    <p className="text-gray-400 mt-1">Apply for leave and track your requests</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="bg-brand-orange hover:bg-brand-orange/90">
                    <Plus size={20} />
                    Apply for Leave
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Stats Summary */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-[#0A0A0B] border border-white/5 rounded-[2rem] p-8">
                        <h3 className="text-lg font-bold text-white mb-6">Leave Balance</h3>
                        <div className="space-y-4">
                            {[
                                { label: 'Sick Leave', used: 2, total: 12, color: 'blue' },
                                { label: 'Casual Leave', used: 4, total: 10, color: 'orange' },
                                { label: 'Emergency', used: 1, total: 5, color: 'red' }
                            ].map((item) => (
                                <div key={item.label} className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-400">{item.label}</span>
                                        <span className="text-white font-bold">{item.used}/{item.total}</span>
                                    </div>
                                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full bg-brand-${item.color === 'orange' ? 'orange' : item.color + '-500'}`}
                                            style={{ width: `${(item.used / item.total) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-brand-orange/10 border border-brand-orange/20 rounded-[2rem] p-8">
                        <div className="flex items-center gap-3 text-brand-orange mb-4">
                            <AlertCircle size={20} />
                            <h3 className="font-bold">Leave Policy</h3>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            Please apply for leave at least 48 hours in advance for planned leaves.
                            Emergency leaves can be marked as 'Emergency' and will require later justification.
                        </p>
                    </div>
                </div>

                {/* History Table */}
                <div className="lg:col-span-2">
                    <div className="bg-[#0A0A0B] border border-white/5 rounded-[2.5rem] overflow-hidden">
                        <div className="p-8 border-b border-white/5">
                            <h3 className="text-xl font-bold text-white tracking-tight">Request History</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                    <tr>
                                        <th className="px-8 py-4">Type</th>
                                        <th className="px-8 py-4">Dates</th>
                                        <th className="px-8 py-4">Applied On</th>
                                        <th className="px-8 py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {myLeaves.length > 0 ? myLeaves.map((leave) => (
                                        <tr key={leave.id} className="hover:bg-white/[0.02] transition-colors group">
                                            <td className="px-8 py-6">
                                                <span className="text-sm font-bold text-white group-hover:text-brand-orange transition-colors">{leave.type}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="text-sm text-gray-300">
                                                    {leave.startDate}
                                                    <span className="mx-2 text-gray-600">→</span>
                                                    {leave.endDate}
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="text-xs text-gray-500">{new Date(leave.appliedAt).toLocaleDateString()}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusStyle(leave.status)}`}>
                                                    {getStatusIcon(leave.status)}
                                                    {leave.status}
                                                </span>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="4" className="px-8 py-20 text-center">
                                                <div className="flex flex-col items-center gap-3 opacity-20">
                                                    <Clock size={48} />
                                                    <p className="text-sm font-bold">No leave requests found</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Application Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-[#0A0A0B] border border-white/10 rounded-[2.5rem] w-full max-w-lg relative z-10 overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 border-b border-white/5 flex justify-between items-center">
                                <h2 className="text-2xl font-bold text-white">Apply for Leave</h2>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                                    <XCircle size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <Select
                                    label="Leave Type"
                                    options={leaveTypes}
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                    required
                                />

                                <div className="grid grid-cols-2 gap-4">
                                    <Input
                                        label="Start Date"
                                        type="date"
                                        value={formData.startDate}
                                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                        required
                                    />
                                    <Input
                                        label="End Date"
                                        type="date"
                                        value={formData.endDate}
                                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 ml-1">Reason for Leave</label>
                                    <textarea
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all h-32 resize-none"
                                        placeholder="Describe your reason..."
                                        value={formData.reason}
                                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="pt-4 flex gap-4">
                                    <Button onClick={() => setIsModalOpen(false)} type="button" variant="outline" className="flex-1">
                                        Cancel
                                    </Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange hover:bg-brand-orange/90">
                                        Submit Request
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MentorLeave;
