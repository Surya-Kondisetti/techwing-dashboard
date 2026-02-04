import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Video, MapPin, ChevronLeft, ChevronRight, Zap, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';

const EventCalendar = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());

    const events = [
        { id: 1, title: 'Live Q&A: Advanced React', time: '10:00 AM', type: 'Live Session', color: 'orange', date: '2026-02-05' },
        { id: 2, title: 'Portfolio Review Batch A', time: '02:00 PM', type: 'Workshop', color: 'blue', date: '2026-02-06' },
        { id: 3, title: 'Data Structures Mock Test', time: '11:30 AM', type: 'Exam', color: 'red', date: '2026-02-08' },
        { id: 4, title: 'Career Guidance: Resume Tips', time: '04:00 PM', type: 'Seminar', color: 'purple', date: '2026-02-10' },
    ];

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="space-y-10 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white flex items-center gap-3 tracking-tighter">
                        <CalendarIcon className="text-brand-orange" size={32} />
                        Academic Timeline
                    </h1>
                    <p className="text-gray-400 mt-1 font-medium italic">Synchronize your learning schedule with the global cohort</p>
                </div>
                <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
                    <button className="p-2 text-gray-400 hover:text-white transition-colors"><ChevronLeft size={20} /></button>
                    <span className="text-[10px] font-black text-white uppercase tracking-widest px-4">February 2026</span>
                    <button className="p-2 text-gray-400 hover:text-white transition-colors"><ChevronRight size={20} /></button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
                {/* Main Calendar Grid */}
                <div className="lg:col-span-5 glass-card p-10 rounded-[3.5rem] border border-white/5 bg-white/[0.01]">
                    <div className="grid grid-cols-7 gap-4 mb-8">
                        {weekDays.map(day => (
                            <div key={day} className="text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">{day}</div>
                        ))}
                    </div>
                    <div className="grid grid-cols-7 gap-4">
                        {Array.from({ length: 28 }).map((_, i) => {
                            const day = i + 1;
                            const isToday = day === 4; // Mock today
                            const hasEvent = events.some(e => new Date(e.date).getDate() === day);

                            return (
                                <motion.div
                                    key={day}
                                    whileHover={{ y: -2 }}
                                    className={`h-32 rounded-3xl p-4 border transition-all cursor-pointer relative group ${isToday
                                            ? 'bg-brand-orange/20 border-brand-orange shadow-glow shadow-brand-orange/10'
                                            : 'bg-white/5 border-white/5 hover:border-white/20'
                                        }`}
                                >
                                    <span className={`text-sm font-black ${isToday ? 'text-brand-orange' : 'text-gray-500'}`}>{day}</span>
                                    {hasEvent && (
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <div className="w-full h-1 bg-brand-orange rounded-full" />
                                            <div className="mt-1 text-[8px] font-black text-white uppercase truncate opacity-0 group-hover:opacity-100 transition-opacity">
                                                {events.find(e => new Date(e.date).getDate() === day)?.type}
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Event Sidebar */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-gradient-to-br from-brand-orange/10 to-transparent">
                        <h3 className="text-xl font-black text-white uppercase tracking-tight mb-8">Up Next</h3>
                        <div className="space-y-6">
                            {events.map((event, idx) => (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="p-6 rounded-3xl bg-white/5 border border-white/10 group hover:border-brand-orange/30 transition-all cursor-pointer"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest bg-${event.color}-500/10 text-${event.color === 'red' ? 'red' : event.color}-500`}>
                                            {event.type}
                                        </span>
                                        <div className="flex items-center gap-1 text-[9px] font-black text-gray-500 uppercase">
                                            <Clock size={12} /> {event.time}
                                        </div>
                                    </div>
                                    <h4 className="text-white font-bold mb-4 group-hover:text-brand-orange transition-colors">{event.title}</h4>
                                    <Button className="w-full h-12 bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest hover:bg-brand-orange hover:text-white transition-all">
                                        Join Session <Video size={14} className="ml-2" />
                                    </Button>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-white/[0.02]">
                        <div className="flex items-center gap-4 mb-6">
                            <Target className="text-blue-500" />
                            <h3 className="text-sm font-black text-white uppercase tracking-tight">Focus Goals</h3>
                        </div>
                        <div className="space-y-4">
                            <GoalItem text="Complete 2 mock interviews this week" completed={true} />
                            <GoalItem text="Submit Auth project before Sunday" completed={false} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const GoalItem = ({ text, completed }) => (
    <div className="flex items-center gap-3">
        <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${completed ? 'bg-green-500 border-green-500' : 'border-white/20'
            }`}>
            {completed && <CheckCircle size={10} className="text-white" />}
        </div>
        <p className={`text-xs font-medium ${completed ? 'text-gray-600 line-through' : 'text-gray-400'}`}>{text}</p>
    </div>
);

export default EventCalendar;
