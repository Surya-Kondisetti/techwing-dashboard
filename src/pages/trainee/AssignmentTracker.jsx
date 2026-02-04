import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ClipboardList, Clock, CheckCircle, AlertCircle, Upload, FileText, ChevronRight, Award } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const AssignmentTracker = () => {
    const { assignments, updateAssignmentStatus } = useData();
    const [filter, setFilter] = useState('All');

    const filteredAssignments = assignments.filter(a => {
        if (filter === 'All') return true;
        return a.status === filter;
    });

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Completed': return 'bg-green-500/10 text-green-500 border-green-500/20';
            case 'In Progress': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
            case 'Pending': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
            default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
        }
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white flex items-center gap-3 tracking-tighter">
                        <ClipboardList className="text-brand-orange" size={32} />
                        Mission Board
                    </h1>
                    <p className="text-gray-400 mt-1 font-medium italic">Track your project submissions and academic milestones</p>
                </div>
                <div className="flex gap-4">
                    {['All', 'Pending', 'In Progress', 'Completed'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${filter === f ? 'bg-brand-orange border-brand-orange text-white' : 'bg-white/5 border-white/10 text-gray-500 hover:text-white'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-6">
                    <AnimatePresence mode='popLayout'>
                        {filteredAssignments.map((a, idx) => (
                            <motion.div
                                key={a.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card p-8 rounded-[3rem] border border-white/5 bg-white/[0.01] flex items-center gap-8 group hover:bg-white/[0.03] transition-all"
                            >
                                <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center border ${getStatusStyle(a.status)}`}>
                                    {a.status === 'Completed' ? <CheckCircle size={24} /> : a.status === 'In Progress' ? <Clock size={24} /> : <AlertCircle size={24} />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-xl font-black text-white truncate group-hover:text-brand-orange transition-colors">{a.title}</h3>
                                        <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] border ${getStatusStyle(a.status)}`}>
                                            {a.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                        <span className="flex items-center gap-2"><Clock size={12} className="text-brand-orange" /> Deadline: {a.deadline}</span>
                                        <span className="w-1 h-1 rounded-full bg-gray-800" />
                                        <span>{a.batch}</span>
                                    </div>
                                </div>
                                <div className="shrink-0 flex items-center gap-4">
                                    {a.grade && (
                                        <div className="text-center px-4 py-2 bg-brand-orange/10 rounded-2xl border border-brand-orange/20">
                                            <p className="text-[8px] font-black text-brand-orange uppercase">Grade</p>
                                            <p className="text-xl font-black text-white leading-none">{a.grade}</p>
                                        </div>
                                    )}
                                    <Button className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-brand-orange transition-all p-0">
                                        <Upload size={18} />
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="space-y-8">
                    <div className="glass-card p-10 rounded-[3.5rem] border border-white/5 bg-gradient-to-br from-brand-orange/10 to-transparent flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-full border-4 border-brand-orange/20 flex items-center justify-center mb-6 relative">
                            <Award className="text-brand-orange" size={40} />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-0 border-t-4 border-brand-orange rounded-full"
                            />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Academic Rank</h3>
                        <p className="text-gray-400 text-sm font-medium mb-8">Maintain a completion rate above 90% to unlock exclusive placement drives.</p>
                        <div className="w-full bg-black/40 rounded-full h-2 mb-2 overflow-hidden">
                            <div className="bg-brand-orange h-full w-[85%]" />
                        </div>
                        <div className="flex justify-between w-full text-[10px] font-black uppercase tracking-widest">
                            <span className="text-gray-600">85% Completion</span>
                            <span className="text-brand-orange">Level Alpha</span>
                        </div>
                    </div>

                    <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/[0.02]">
                        <h3 className="text-[10px] font-black text-white uppercase tracking-widest mb-6">Submission Rules</h3>
                        <div className="space-y-4">
                            <RuleItem text="All code must be submitted via GitHub links." />
                            <RuleItem text="Late submissions carry a 10% grade penalty." />
                            <RuleItem text="Video walkthrough is mandatory for major projects." />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const RuleItem = ({ text }) => (
    <div className="flex items-start gap-3">
        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
        <p className="text-xs text-gray-500 font-medium leading-relaxed">{text}</p>
    </div>
);

export default AssignmentTracker;
