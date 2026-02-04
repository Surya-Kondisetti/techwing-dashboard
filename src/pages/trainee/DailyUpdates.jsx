import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { Send, History, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import Button from '../../components/ui/Button';
import PageMotion from '../../components/ui/PageMotion';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const DailyUpdates = () => {
    const { user } = useAuth();
    const { dailyUpdates, addDailyUpdate } = useData();
    const [formData, setFormData] = useState({
        today: '',
        tomorrow: '',
        blockers: ''
    });
    const [success, setSuccess] = useState(null);
    const reduce = useReducedMotion();

    // Show newest first
    const myUpdates = [...dailyUpdates.filter(u => u.traineeId === user?.id)].sort((a, b) => b.timestamp.localeCompare(a.timestamp));

    const handleSubmit = (e) => {
        e.preventDefault();
        const newUpdate = {
            id: Date.now(),
            traineeId: user?.id,
            traineeName: user?.name,
            batch: user?.enrolledCourse,
            today: formData.today,
            tomorrow: formData.tomorrow,
            blockers: formData.blockers,
            date: new Date().toLocaleDateString(),
            timestamp: new Date().toISOString()
        };
        addDailyUpdate(newUpdate);
        setFormData({ today: '', tomorrow: '', blockers: '' });

        // Friendly in-page confirmation instead of alert
        setSuccess('Daily update submitted successfully');
        setTimeout(() => setSuccess(null), 3200);
    };

    return (
        <PageMotion>
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold dark:text-white tracking-tight">Daily <span className="text-brand-orange">Progress</span></h1>
                        <p className="text-gray-500 dark:text-gray-400 font-medium">Log your daily activities and blockers</p>
                    </div>

                    {/* Small decorative hero */}
                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="hidden sm:flex items-center gap-3"
                    >
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-brand-orange to-brand-yellow flex items-center justify-center shadow-md">
                            <Send className="text-white" />
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-700 space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">What did you do today?</label>
                                <motion.textarea
                                    animate={reduce ? {} : { y: 0 }}
                                    whileFocus={reduce ? {} : { y: -2 }}
                                    className="w-full bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-4 border-none outline-none focus:ring-2 focus:ring-brand-orange/30 text-sm dark:text-white resize-none"
                                    rows="4"
                                    placeholder="Worked on React Context API, implemented DataProvider..."
                                    value={formData.today}
                                    onChange={(e) => setFormData({ ...formData, today: e.target.value })}
                                    required
                                ></motion.textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">What is the plan for tomorrow?</label>
                                <motion.textarea
                                    animate={reduce ? {} : { y: 0 }}
                                    whileFocus={reduce ? {} : { y: -2 }}
                                    className="w-full bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-4 border-none outline-none focus:ring-2 focus:ring-brand-orange/30 text-sm dark:text-white resize-none"
                                    rows="3"
                                    placeholder="Will start with Framer Motion animations..."
                                    value={formData.tomorrow}
                                    onChange={(e) => setFormData({ ...formData, tomorrow: e.target.value })}
                                    required
                                ></motion.textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Any Blockers?</label>
                                <div className="flex gap-4">
                                    <div className="flex-1 relative">
                                        <AlertCircle className="absolute left-4 top-4 text-gray-400" size={18} />
                                        <motion.textarea
                                            animate={reduce ? {} : { y: 0 }}
                                            whileFocus={reduce ? {} : { y: -2 }}
                                            className="w-full bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-4 pl-12 border-none outline-none focus:ring-2 focus:ring-red-500/20 text-sm dark:text-white resize-none"
                                            rows="2"
                                            placeholder="Facing some issues with OAuth integration..."
                                            value={formData.blockers}
                                            onChange={(e) => setFormData({ ...formData, blockers: e.target.value })}
                                        ></motion.textarea>
                                    </div>
                                </div>
                            </div>

                            <Button type="submit" className="w-full !rounded-2xl py-4" icon={Send}>Submit Daily Update</Button>
                        </form>

                        {/* Success toast (in-page) */}
                        <AnimatePresence>
                            {success && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.28 }}
                                    role="status"
                                    aria-live="polite"
                                    className="fixed right-6 top-6 z-[60] bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-5 py-3 rounded-2xl shadow-md flex items-center gap-3"
                                >
                                    <CheckCircle2 className="text-green-500" />
                                    <div className="text-sm font-medium dark:text-white">{success}</div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* History Section */}
                    <div className="space-y-6">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-700">
                            <h3 className="font-bold dark:text-white mb-6 flex items-center gap-2">
                                <History className="text-brand-orange" size={20} /> Past Updates
                            </h3>

                            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-hide">
                                <AnimatePresence initial={false}>
                                    {myUpdates.length > 0 ? (
                                        myUpdates.map((upd) => (
                                            <motion.div
                                                layout
                                                key={upd.id}
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.98 }}
                                                transition={{ duration: 0.24 }}
                                                className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border dark:border-gray-700 group cursor-default"
                                            >
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                                                        <Calendar size={12} /> {upd.date}
                                                    </span>
                                                    <CheckCircle2 size={14} className="text-green-500" />
                                                </div>
                                                <p className="text-xs dark:text-gray-300 font-medium line-clamp-3">{upd.today}</p>
                                            </motion.div>
                                        ))
                                    ) : (
                                        <motion.p
                                            className="text-center text-gray-400 py-8 text-sm font-medium italic"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            No updates logged yet.
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageMotion>
    );
};

export default DailyUpdates;
