import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Calendar, Video, Clock, User, Plus, X, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { motion, AnimatePresence } from 'framer-motion';

const SessionScheduler = () => {
    const { sessions, addSession, deleteSession, users } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const trainees = users.filter(u => u.role === 'trainee');
    const traineeOptions = trainees.map(t => ({ value: t.name, label: t.name }));

    const [formData, setFormData] = useState({
        student: '',
        date: '',
        time: '',
        type: 'Technical Review',
        meetingUrl: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addSession({
            id: Date.now(),
            ...formData,
            status: 'Upcoming'
        });
        setIsModalOpen(false);
        setFormData({ student: '', date: '', time: '', type: 'Technical Review', meetingUrl: '' });
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Video className="text-brand-orange" size={32} />
                        1-on-1 Sessions
                    </h1>
                    <p className="text-gray-400 mt-1">Schedule and manage your consultations with students</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="bg-brand-orange">
                    <Plus size={20} />
                    Schedule Session
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Upcoming Sessions */}
                <div className="space-y-6">
                    <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Clock size={14} /> Upcoming Consultations
                    </h3>
                    <div className="space-y-4">
                        {sessions.filter(s => s.status === 'Upcoming').map((session) => (
                            <motion.div
                                key={session.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="glass-card p-6 rounded-[2.5rem] border border-white/5 hover:border-brand-orange/20 transition-all group"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                                            <User size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-lg">{session.student}</h4>
                                            <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest">{session.type}</span>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest border border-green-500/20">
                                        Confirmed
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                                        <p className="text-[9px] font-bold text-gray-500 uppercase mb-1">Date</p>
                                        <div className="flex items-center gap-2 text-white font-bold text-sm">
                                            <Calendar size={14} className="text-brand-orange" />
                                            {session.date}
                                        </div>
                                    </div>
                                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                                        <p className="text-[9px] font-bold text-gray-500 uppercase mb-1">Time</p>
                                        <div className="flex items-center gap-2 text-white font-bold text-sm">
                                            <Clock size={14} className="text-brand-orange" />
                                            {session.time}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <a
                                        href={session.meetingUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-6 py-2 rounded-xl bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-brand-orange hover:text-white transition-all shadow-glow shadow-white/10"
                                    >
                                        Join Meeting <ArrowRight size={14} />
                                    </a>
                                    <button
                                        onClick={() => deleteSession(session.id)}
                                        className="p-2 text-gray-600 hover:text-red-500 transition-colors"
                                    >
                                        Cancel Slot
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                        {sessions.length === 0 && (
                            <div className="py-20 text-center glass rounded-[3rem] border-dashed border-white/10">
                                <Video size={48} className="mx-auto text-gray-800 mb-4" />
                                <p className="text-gray-600 font-bold uppercase text-[10px] tracking-widest">No sessions scheduled</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Calendar View Placeholder / Statistics */}
                <div className="space-y-6">
                    <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
                        <TrendingUp size={14} /> Scheduling Insights
                    </h3>
                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 h-[400px] flex flex-col justify-center items-center text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                            <Calendar size={300} />
                        </div>
                        <div className="space-y-4 relative z-10">
                            <div className="w-20 h-20 rounded-full bg-brand-orange/10 flex items-center justify-center mx-auto mb-6 border border-brand-orange/20">
                                <CheckCircle2 size={40} className="text-brand-orange" />
                            </div>
                            <h4 className="text-2xl font-black text-white italic">"Quality over Quantity"</h4>
                            <p className="text-gray-500 text-sm max-w-xs mx-auto leading-relaxed font-medium">
                                You have successfully completed <span className="text-brand-orange font-bold">14 consultations</span> this month. Your average student feedback score is <span className="text-white font-bold">4.9/5</span>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-[#0A0A0B] border border-white/10 rounded-[2.5rem] w-full max-w-xl relative z-10"
                        >
                            <div className="p-8 border-b border-white/5 flex justify-between items-center">
                                <h2 className="text-2xl font-black text-white">Schedule 1-on-1</h2>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white"><X size={24} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <Select
                                    label="Select Trainee"
                                    options={traineeOptions}
                                    value={formData.student}
                                    onChange={e => setFormData({ ...formData, student: e.target.value })}
                                    required
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <Input
                                        label="Date"
                                        type="date"
                                        value={formData.date}
                                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                                        required
                                    />
                                    <Input
                                        label="Time Slot"
                                        type="time"
                                        value={formData.time}
                                        onChange={e => setFormData({ ...formData, time: e.target.value })}
                                        required
                                    />
                                </div>
                                <Select
                                    label="Session Type"
                                    options={[
                                        { value: 'Technical Review', label: 'Technical Review' },
                                        { value: 'Mock Interview Focus', label: 'Mock Interview Focus' },
                                        { value: 'Career Counseling', label: 'Career Counseling' },
                                        { value: 'Doubt Clearing', label: 'Doubt Clearing' }
                                    ]}
                                    value={formData.type}
                                    onChange={e => setFormData({ ...formData, type: e.target.value })}
                                />
                                <Input
                                    label="Meeting Link (Google Meet/Zoom)"
                                    placeholder="https://meet.google.com/..."
                                    value={formData.meetingUrl}
                                    onChange={e => setFormData({ ...formData, meetingUrl: e.target.value })}
                                    required
                                />
                                <Button type="submit" className="w-full bg-brand-orange py-4">Create Booking</Button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SessionScheduler;
