import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, BookOpen, Award, TrendingUp, Activity, ArrowUpRight, Crown, Sparkles, Clock, DollarSign, History, Zap, ShieldAlert, Send, Layers, Database, MessageSquare, Palette, Lock, Shield, Bell, Target, Share2, HelpCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

const ROTATION_RANGE = 20;
const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

// --- 3D Tilt Card Component ---
const TiltStatCard = ({ title, value, icon: Icon, trend, color, delay }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const xSpring = useSpring(x);
    const ySpring = useSpring(y);
    const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = (e.clientX - rect.left) * ROTATION_RANGE / width - HALF_ROTATION_RANGE;
        const mouseY = (e.clientY - rect.top) * ROTATION_RANGE / height - HALF_ROTATION_RANGE;
        const rX = (mouseY / height) * -ROTATION_RANGE;
        const rY = (mouseX / width) * ROTATION_RANGE;
        x.set(rX);
        y.set(rY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const colorStyles = {
        blue: 'from-blue-500/20 to-blue-600/5 text-blue-400 border-blue-500/30',
        indigo: 'from-indigo-500/20 to-indigo-600/5 text-indigo-400 border-indigo-500/30',
        green: 'from-emerald-500/20 to-emerald-600/5 text-emerald-400 border-emerald-500/30',
        orange: 'from-orange-500/20 to-orange-600/5 text-orange-400 border-orange-500/30'
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            style={{ transformStyle: "preserve-3d", transform }}
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`relative group h-48 rounded-[2rem] bg-gradient-to-br ${colorStyles[color]} border backdrop-blur-md overflow-hidden p-6 flex flex-col justify-between`}
        >
            {/* Holographic Shine */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-tr from-white/10 via-transparent to-transparent transition-opacity duration-300 pointer-events-none" />

            <div className="flex justify-between items-start" style={{ transform: "translateZ(20px)" }}>
                <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm`}>
                    <Icon size={24} />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest bg-white/5 py-1 px-2 rounded-lg border border-white/5">
                    <TrendingUp size={12} className="text-green-400" />
                    <span className="text-green-400">+{trend}%</span>
                </div>
            </div>

            <div style={{ transform: "translateZ(30px)" }}>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">{title}</h3>
                <div className="text-4xl font-black text-white tracking-tighter">{value}</div>
            </div>
        </motion.div>
    );
};

const AdminDashboard = () => {
    const { stats, banners, placements, certificationSlots, isLoading } = useData();
    const [currentBanner, setCurrentBanner] = useState(0);
    const navigate = useNavigate();

    // Auto-rotate banners
    useEffect(() => {
        if (!banners.length) return;
        const interval = setInterval(() => {
            setCurrentBanner((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [banners]);

    if (isLoading || !stats) {
        return (
            <div className="h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-orange"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12">
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row justify-between items-end gap-6"
            >
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-[10px] font-black uppercase tracking-widest mb-3">
                        <Activity size={12} className="animate-pulse" /> System Operational
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter">
                        Command <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-yellow">Center</span>
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Server Time</div>
                        <div className="text-xl font-mono font-black text-white tracking-widest">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                </div>
            </motion.div>

            {/* 3D Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-[1000px]">
                <TiltStatCard
                    title="Total Trainees"
                    value={stats.totalTrainees}
                    icon={Users}
                    trend={12}
                    color="blue"
                    delay={0.1}
                />
                <TiltStatCard
                    title="Active Courses"
                    value={stats.activeCourses}
                    icon={BookOpen}
                    trend={5}
                    color="indigo"
                    delay={0.2}
                />
                <TiltStatCard
                    title="Placements"
                    value={stats.placedTrainees}
                    icon={Award}
                    trend={8}
                    color="green"
                    delay={0.3}
                />
                <TiltStatCard
                    title="Monthly Revenue"
                    value={`$${(stats.monthlyRevenue / 1000).toFixed(1)}k`}
                    icon={Crown}
                    trend={15}
                    color="orange"
                    delay={0.4}
                />
            </div>

            {/* Layout Grid: Banners + Leaderboard */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Interactive Banner Area */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="lg:col-span-2 relative group"
                >
                    <div className="absolute inset-0 bg-brand-orange/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-brand-orange/30 transition-colors duration-700" />

                    <div className="relative h-[400px] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-[#0a0a0a]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentBanner}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.8 }}
                                className={`absolute inset-0 bg-gradient-to-br ${banners[currentBanner]?.color || 'from-gray-800 to-black'} p-12 flex flex-col justify-end`}
                            >
                                <div className="absolute top-0 right-0 p-12 opacity-10">
                                    <Sparkles size={120} />
                                </div>

                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="relative z-10"
                                >
                                    <div className="flex gap-2 mb-6">
                                        {banners.map((_, idx) => (
                                            <div
                                                key={idx}
                                                onClick={() => setCurrentBanner(idx)}
                                                className={`h-1 cursor-pointer transition-all duration-300 rounded-full ${idx === currentBanner ? 'w-12 bg-white' : 'w-4 bg-white/20 hover:bg-white/40'}`}
                                            />
                                        ))}
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight tracking-tight max-w-xl">
                                        {banners[currentBanner]?.title}
                                    </h2>
                                    <p className="text-lg text-white/70 font-medium max-w-md mb-8">
                                        {banners[currentBanner]?.subtitle}
                                    </p>

                                    <button className="flex items-center gap-2 bg-white/10 hover:bg-white text-white hover:text-black px-6 py-3 rounded-xl font-bold uppercase text-xs tracking-widest transition-all duration-300 border border-white/20 hover:border-transparent group/btn backdrop-blur-sm">
                                        View Details <ArrowUpRight size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </button>
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </motion.div>

                {/* Holographic Leaderboard */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="relative bg-black/40 backdrop-blur-xl rounded-[3rem] border border-white/10 p-8 flex flex-col h-[400px]"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-black text-white tracking-widest uppercase flex items-center gap-2">
                            <Crown size={20} className="text-yellow-400" /> Top Talent
                        </h3>
                        <div className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-gray-400 border border-white/5 uppercase">
                            Global Rank
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 hover:scrollbar-thumb-brand-orange/50 space-y-4">
                        {stats.topPerformers.map((student, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ x: 20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.7 + idx * 0.1 }}
                                className="group flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`relative w-10 h-10 flex items-center justify-center rounded-xl font-black text-sm
                                        ${idx === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-black shadow-lg shadow-yellow-500/20' :
                                            idx === 1 ? 'bg-white/10 text-white' :
                                                idx === 2 ? 'bg-orange-900/40 text-orange-400' : 'bg-transparent text-gray-500 border border-white/10'}`}>
                                        {idx + 1}
                                        {idx === 0 && <Crown size={12} className="absolute -top-1 -right-1 text-white drop-shadow-md animate-bounce" />}
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-white group-hover:text-brand-orange transition-colors">{student.name}</div>
                                        <div className="text-[10px] font-mono text-gray-500">{student.course}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-black text-white">{student.score}</div>
                                    <div className="text-[10px] font-bold text-gray-600 uppercase">Score</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-white/5">
                        <button className="w-full py-3 rounded-xl bg-white/5 hover:bg-brand-orange text-gray-400 hover:text-white text-xs font-black uppercase tracking-widest transition-all duration-300">
                            View Full Report
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* --- Section 3: Placements & Certification Monitor --- */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

                {/* Recent Placements Ticker */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-[#0A0A0B]/60 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 overflow-hidden relative"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                            <Sparkles size={20} className="text-brand-orange" /> Recent Placements
                        </h3>
                        <div className="bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20 text-[10px] font-bold text-brand-orange uppercase tracking-wider animate-pulse">
                            Live Updates
                        </div>
                    </div>

                    {/* Horizontal Scroll / Ticker */}
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                        {placements.map((p, i) => (
                            <div key={i} className="min-w-[200px] bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col gap-3 snap-start hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <img src={p.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(p.studentName || 'Student')}&background=random`} alt="" className="w-10 h-10 rounded-full border border-white/10" />
                                    <div>
                                        <div className="font-bold text-white text-sm">{p.studentName || 'Unknown'}</div>
                                        <div className="text-[10px] text-gray-400">{p.role || 'Trainee'}</div>
                                    </div>
                                </div>
                                <div className="mt-auto pt-3 border-t border-white/5 flex justify-between items-center">
                                    <span className="text-xs font-black text-gray-300">{p.company}</span>
                                    <span className="text-xs font-bold text-green-400">{p.package}</span>
                                </div>
                            </div>
                        ))}
                        {placements.length === 0 && (
                            <div className="w-full text-center text-gray-500 text-xs py-4">No recent placements</div>
                        )}
                    </div>
                </motion.div>

                {/* Certification Slot Monitor */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="bg-[#0A0A0B]/60 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                            <Activity size={20} className="text-blue-500" /> Exam Slot Monitor
                        </h3>
                        <button className="text-[10px] font-bold text-gray-500 hover:text-white uppercase tracking-wider transition-colors">
                            Manage Slots
                        </button>
                    </div>

                    <div className="space-y-4">
                        {certificationSlots.map((slot, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group">
                                <div className="flex items-center gap-4">
                                    <div className={`w-2 h-12 rounded-full ${slot.status === 'full' ? 'bg-red-500' : slot.status === 'filling-fast' ? 'bg-orange-500' : 'bg-green-500'}`} />
                                    <div>
                                        <div className="font-bold text-white">{slot.exam}</div>
                                        <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                                            <span className="flex items-center gap-1">
                                                <Clock size={12} />
                                                {new Date(slot.date).toLocaleDateString()} • {slot.time}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xl font-black text-white">{slot.total - slot.booked}<span className="text-xs font-normal text-gray-500">/{slot.total}</span></div>
                                    <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Available</div>
                                </div>
                            </div>
                        ))}
                        {certificationSlots.length === 0 && (
                            <div className="w-full text-center text-gray-500 text-xs py-4">No exams scheduled</div>
                        )}
                    </div>
                </motion.div>

            </div>

            {/* --- Section 4: Quick Command & Admin Controls --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <ActionCard
                    title="Financial Hub"
                    desc="Manage tuition & payroll"
                    icon={DollarSign}
                    color="green"
                    onClick={() => navigate('/admin/finance')}
                />
                <ActionCard
                    title="Audit Logs"
                    desc="Monitor system activity"
                    icon={History}
                    color="blue"
                    onClick={() => navigate('/admin/audit')}
                />
                <ActionCard
                    title="Command Center"
                    desc="Global configurations"
                    icon={Zap}
                    color="orange"
                    onClick={() => navigate('/admin/command')}
                />
                <ActionCard
                    title="Support Hub"
                    desc="Resolve user tickets"
                    icon={MessageSquare}
                    color="blue"
                    onClick={() => navigate('/admin/support')}
                />
                <ActionCard
                    title="Bulk Onboarding"
                    desc="Mass trainee imports"
                    icon={Layers}
                    color="orange"
                    onClick={() => navigate('/admin/bulk')}
                />
                <ActionCard
                    title="Data Vault"
                    desc="Export & master logs"
                    icon={Database}
                    color="indigo"
                    onClick={() => navigate('/admin/export')}
                />
                <ActionCard
                    title="Platform Health"
                    desc="Analytics & feedback"
                    icon={ShieldAlert}
                    color="indigo"
                    onClick={() => navigate('/admin/analytics')}
                />
                <ActionCard
                    title="Identity & Theme"
                    desc="Branding controls"
                    icon={Palette}
                    color="blue"
                    onClick={() => navigate('/admin/branding')}
                />
                <ActionCard
                    title="Access Control"
                    desc="Permissions & roles"
                    icon={Lock}
                    color="red"
                    onClick={() => navigate('/admin/permissions')}
                />
                <ActionCard
                    title="Security Command"
                    desc="Monitor platform"
                    icon={Shield}
                    color="green"
                    onClick={() => navigate('/admin/security')}
                />
                <ActionCard
                    title="Notification Hub"
                    desc="Sent alerts & history"
                    icon={Bell}
                    color="orange"
                    onClick={() => navigate('/admin/notifications')}
                />
                <ActionCard
                    title="Career Insights"
                    desc="Placement analytics"
                    icon={Target}
                    color="pink"
                    onClick={() => navigate('/admin/placements/analytics')}
                />
                <ActionCard
                    title="Integration Hub"
                    desc="API & Webooks"
                    icon={Share2}
                    color="purple"
                    onClick={() => navigate('/admin/integrations')}
                />
                <ActionCard
                    title="System Guide"
                    desc="Help & Support"
                    icon={HelpCircle}
                    color="blue"
                    onClick={() => navigate('/admin/help')}
                />
            </div>
        </div>
    );
};

const ActionCard = ({ title, desc, icon: Icon, color, onClick }) => {
    const colors = {
        green: 'bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20',
        blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20 hover:bg-blue-500/20',
        orange: 'bg-brand-orange/10 text-brand-orange border-brand-orange/20 hover:bg-brand-orange/20',
        indigo: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20 hover:bg-indigo-500/20',
        red: 'bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20',
        pink: 'bg-pink-500/10 text-pink-500 border-pink-500/20 hover:bg-pink-500/20',
        purple: 'bg-purple-500/10 text-purple-500 border-purple-500/20 hover:bg-purple-500/20'
    };

    return (
        <motion.button
            whileHover={{ y: -5, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`p-8 rounded-[2.5rem] border text-left transition-all duration-300 ${colors[color]}`}
        >
            <div className="p-3 rounded-2xl bg-white/10 w-fit mb-6">
                <Icon size={24} />
            </div>
            <h4 className="text-xl font-black mb-2">{title}</h4>
            <p className="text-sm font-medium opacity-70">{desc}</p>
        </motion.button>
    );
};

export default AdminDashboard;
