import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { BookOpen, Target, Award, PlayCircle, Star, Zap, Sparkles, Briefcase, ClipboardList, Calendar, MessageSquare, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FeatureCard = ({ title, desc, icon: Icon, color, onClick, delay, isNew }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        whileHover={{ y: -8, transition: { duration: 0.2 } }}
        onClick={onClick}
        className="group bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-2xl hover:shadow-brand-orange/5 transition-all cursor-pointer relative overflow-hidden"
    >
        {isNew && (
            <div className="absolute top-4 right-4 bg-brand-orange text-white text-[8px] font-black px-2 py-1 rounded-full tracking-widest animate-pulse">
                NEW
            </div>
        )}
        <div className={`w-14 h-14 bg-${color}-50 dark:bg-${color}-900/20 text-${color}-600 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-500`}>
            <Icon size={28} />
        </div>
        <h3 className="text-xl font-black dark:text-white mb-2 tracking-tight">{title}</h3>
        <p className="text-sm text-gray-400 font-medium leading-relaxed">{desc}</p>

        <div className="mt-6 flex items-center gap-2 text-brand-orange font-bold text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
            Learn More <span>→</span>
        </div>
    </motion.div>
);

const TraineeDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const dailyQuote = {
        text: "Excellence is not a skill, it is an attitude.",
        author: "Ralph Marston"
    };

    const currentCourse = {
        title: user?.enrolledCourse || "Full Stack Engineering",
        progress: user?.progress || 48,
        nextLesson: "Advanced State Orchestration"
    };

    return (
        <div className="space-y-10">
            {/* Header section with Greeting */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6"
            >
                <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-[10px] font-black uppercase tracking-widest mb-2">
                        <Sparkles size={10} /> Active Learning
                    </div>
                    <h1 className="text-5xl font-black dark:text-white tracking-tighter">
                        Hey, <span className="text-brand-orange">{user?.name?.split(' ')[0] || 'Trainee'}</span>
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">Your learning journey is evolving. Keep pushing!</p>
                </div>
                <div className="bg-white/40 dark:bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/20 shadow-sm max-w-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Target size={80} />
                    </div>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300 italic leading-relaxed">"{dailyQuote.text}"</p>
                    <p className="text-[10px] font-black text-brand-orange mt-2 uppercase tracking-widest">- {dailyQuote.author}</p>
                </div>
            </motion.div>

            {/* Main Progress Card */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-[#1A1A1D] rounded-[3.5rem] p-10 lg:p-14 text-white relative overflow-hidden shadow-2xl border border-white/10"
            >
                {/* Visual Depth Elements */}
                <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-brand-yellow/5 rounded-full blur-[80px] pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
                    <div className="flex-1 space-y-8 w-full">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="bg-brand-orange text-[10px] font-black px-3 py-1.5 rounded-xl text-white uppercase tracking-[0.2em] shadow-lg shadow-brand-orange/20">Resume Academy</span>
                                <div className="h-[1px] flex-1 bg-white/10" />
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter leading-none">{currentCourse.title}</h2>
                            <div className="flex items-center gap-4 text-gray-400 font-bold text-sm">
                                <span className="flex items-center gap-2"><PlayCircle size={18} className="text-brand-orange" /> Next: {currentCourse.nextLesson}</span>
                                <span className="w-1 h-1 rounded-full bg-gray-600" />
                                <span>32 Lessons Left</span>
                            </div>
                        </div>

                        <div className="space-y-4 bg-white/5 p-8 rounded-[2rem] border border-white/5">
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Global Progress</span>
                                    <div className="text-3xl font-black">{currentCourse.progress}%</div>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">+5% this week</span>
                                </div>
                            </div>
                            <div className="h-4 bg-black/40 rounded-full overflow-hidden p-1 shadow-inner">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${currentCourse.progress}%` }}
                                    transition={{ duration: 1.5, ease: "circOut", delay: 0.6 }}
                                    className="h-full bg-gradient-to-r from-brand-orange via-orange-500 to-brand-yellow rounded-full relative"
                                >
                                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    <div className="shrink-0">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/trainee/courses')}
                            className="bg-white text-gray-900 px-12 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-[0_20px_40px_rgba(255,255,255,0.1)] transition-all hover:bg-brand-orange hover:text-white"
                        >
                            Jump Back In
                        </motion.button>
                    </div>
                </div>
            </motion.div>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <FeatureCard
                    title="Mission Board"
                    desc="Track your project submissions and grade history."
                    icon={ClipboardList}
                    color="orange"
                    onClick={() => navigate('/trainee/tasks')}
                    delay={0.4}
                />
                <FeatureCard
                    title="Career Portal"
                    desc="Apply for verified job roles from our hiring partners."
                    icon={Briefcase}
                    color="blue"
                    onClick={() => navigate('/trainee/jobs')}
                    delay={0.5}
                />
                <FeatureCard
                    title="Academic Timeline"
                    desc="Live sessions, mock tests, and submission deadlines."
                    icon={Calendar}
                    color="purple"
                    onClick={() => navigate('/trainee/calendar')}
                    delay={0.6}
                />
                <FeatureCard
                    title="Help Desk"
                    desc="Direct support line for technical or academic queries."
                    icon={MessageSquare}
                    color="indigo"
                    onClick={() => navigate('/trainee/support')}
                    delay={0.7}
                />
                <FeatureCard
                    title="ChatBuddy AI"
                    desc="Engage with our neural career advisor for mock interviews."
                    icon={Zap}
                    color="pink"
                    onClick={() => navigate('/trainee/chat')}
                    delay={0.8}
                />
                <FeatureCard
                    title="My Certificates"
                    desc="Manage and export your verified academic achievements."
                    icon={Award}
                    color="green"
                    onClick={() => navigate('/trainee/certification')}
                    delay={0.9}
                />
            </div>

            {/* Active Missions Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl font-black dark:text-white uppercase tracking-tight flex items-center gap-3">
                        <ClipboardList className="text-brand-orange" /> Upcoming Deadlines
                    </h2>
                    <div className="space-y-4">
                        <DeadlineItem title="React State Orchestration" deadline="Feb 10" type="Major Project" />
                        <DeadlineItem title="API Design Mock Test" deadline="Feb 12" type="Weekly Exam" />
                    </div>
                </div>
                <div className="space-y-6">
                    <h2 className="text-2xl font-black dark:text-white uppercase tracking-tight flex items-center gap-3">
                        <Briefcase className="text-blue-500" /> Top Picks
                    </h2>
                    <div className="glass-card p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Matching your profile</p>
                        <div className="space-y-4">
                            <JobMiniItem company="Google" role="Frontend Dev" salary="15 LPA" />
                            <JobMiniItem company="Meta" role="Product Engineer" salary="24 LPA" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const DeadlineItem = ({ title, deadline, type }) => (
    <div className="glass-card p-6 rounded-3xl border border-white/5 bg-white/[0.02] flex items-center justify-between hover:bg-white/[0.04] transition-all group">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                <Clock size={20} />
            </div>
            <div>
                <h4 className="text-white font-bold group-hover:text-brand-orange transition-colors">{title}</h4>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{type}</p>
            </div>
        </div>
        <div className="text-right">
            <p className="text-xs font-black text-brand-orange uppercase tracking-widest">{deadline}</p>
            <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Left to go</p>
        </div>
    </div>
);

const JobMiniItem = ({ company, role, salary }) => (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-orange/30 transition-all cursor-pointer">
        <div>
            <h4 className="text-xs font-bold text-white">{role}</h4>
            <p className="text-[10px] text-gray-500">{company}</p>
        </div>
        <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">{salary}</span>
    </div>
);

export default TraineeDashboard;
