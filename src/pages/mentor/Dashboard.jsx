import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { Users, Calendar, ClipboardList, Clock, Sparkles, MessageSquare, ArrowRight, Activity, TrendingUp, BookOpen, FileText, Megaphone, FolderOpen, Award, Video, Star, Package } from 'lucide-react';
import StatCard from '../../components/ui/StatCard';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const ActionCard = ({ title, desc, icon: Icon, color, onClick }) => (
    <motion.div
        variants={itemVariants}
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
        onClick={onClick}
        className="glass-card p-6 rounded-[2rem] cursor-pointer group relative overflow-hidden transition-all duration-300 hover:shadow-glow hover:border-brand-orange/30"
    >
        <div className={`absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-500`}>
            <Icon size={120} />
        </div>

        <div className={`w-14 h-14 rounded-2xl bg-${color}-50 dark:bg-${color}-500/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white transition-all duration-500 shadow-inner`}>
            <Icon size={28} className={`text-${color}-500 dark:text-${color}-400 group-hover:text-white transition-colors`} />
        </div>

        <h3 className="text-xl font-black dark:text-white mb-2 tracking-tight group-hover:text-brand-orange transition-colors">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium leading-relaxed mb-8">{desc}</p>

        <div className="absolute bottom-6 left-6 flex items-center gap-2 text-brand-orange font-bold text-xs uppercase tracking-widest opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            Start Now <ArrowRight size={14} />
        </div>
    </motion.div>
);

const PunchCard = ({ onPunch, attendanceLogs }) => {
    const [status, setStatus] = useState('Checked-out');
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState(null);

    // Sync status with logs
    useEffect(() => {
        if (attendanceLogs && attendanceLogs.length > 0) {
            setStatus(attendanceLogs[0].type === 'Check-in' ? 'Checked-in' : 'Checked-out');
        }
    }, [attendanceLogs]);

    const handlePunch = () => {
        setLoading(true);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                const coords = `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`;
                const newStatus = status === 'Checked-in' ? 'Checked-out' : 'Checked-in';
                const type = status === 'Checked-in' ? 'Check-out' : 'Check-in';

                onPunch({
                    id: Date.now(),
                    type,
                    time: new Date().toLocaleTimeString(),
                    date: new Date().toLocaleDateString(),
                    location: coords
                });

                setLocation(coords);
                setStatus(newStatus);
                setLoading(false);
            }, (error) => {
                console.error(error);
                setLoading(false);
                alert("Location access is required for attendance.");
            });
        }
    };

    return (
        <motion.div variants={itemVariants} className="glass rounded-[2rem] p-8 border-brand-orange/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <Clock size={120} />
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${status === 'Checked-in' ? 'bg-green-500/10 text-green-500' : 'bg-gray-500/10 text-gray-500'}`}>
                        <Activity size={32} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">Current Status</p>
                        <h3 className="text-2xl font-black dark:text-white uppercase tracking-tight">{status}</h3>
                        {location && <p className="text-[10px] text-brand-orange font-bold mt-1 tracking-widest uppercase">📍 {location}</p>}
                    </div>
                </div>
                <button
                    onClick={handlePunch}
                    disabled={loading}
                    className={`px-10 py-4 rounded-[1.5rem] font-black uppercase tracking-widest text-sm transition-all shadow-glow ${status === 'Checked-in'
                        ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/20'
                        : 'bg-brand-orange hover:bg-brand-orange/90 text-white shadow-brand-orange/20'
                        } disabled:opacity-50`}
                >
                    {loading ? 'Processing...' : status === 'Checked-in' ? 'Check Out' : 'Check In'}
                </button>
            </div>
        </motion.div>
    );
};

const MentorDashboard = () => {
    const { user } = useAuth();
    const { users, mockInterviews, mentorAttendance, logMentorAttendance } = useData();
    const navigate = useNavigate();

    const myTrainees = users.filter(u => u.role === 'trainee');
    const myInterviews = mockInterviews.filter(i => i.mentor === user?.name);

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-10 max-w-7xl mx-auto"
        >
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10">
                <div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-[11px] font-black uppercase tracking-widest mb-3"
                    >
                        <Sparkles size={12} /> Batch Overseer
                    </motion.div>
                    <h1 className="text-5xl md:text-6xl font-black dark:text-white tracking-tighter mb-2">
                        Mentor <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-yellow">Lounge</span>
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium text-lg max-w-xl leading-relaxed">
                        Welcome back, {user?.name}. You are currently guiding <span className="font-bold text-gray-900 dark:text-white">{myTrainees.length} future engineers</span> toward excellence.
                    </p>
                </div>
                <div className="flex flex-col items-end">
                    <div className="px-5 py-2 glass rounded-full text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">
                        {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                    </div>
                </div>
            </motion.div>

            {/* Attendance Punch In/Out */}
            <PunchCard onPunch={logMentorAttendance} attendanceLogs={mentorAttendance} />

            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="My Trainees"
                    value={myTrainees.length}
                    icon={Users}
                    color="blue"
                    delay={0}
                />
                <StatCard
                    title="Interviews"
                    value={myInterviews.length}
                    icon={ClipboardList}
                    color="orange"
                    delay={0.1}
                />
                <StatCard
                    title="Batch Attendance"
                    value="94%"
                    icon={Calendar}
                    color="green"
                    delay={0.2}
                />
                <StatCard
                    title="Performance"
                    value="4.8/5"
                    icon={TrendingUp}
                    color="indigo"
                    delay={0.3}
                />
            </motion.div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ActionCard
                    title="Attendance"
                    desc="Take student attendance via QR or Manual ID."
                    icon={Calendar}
                    color="orange"
                    onClick={() => navigate('/mentor/attendance')}
                />
                <ActionCard
                    title="Student Groups"
                    desc="Manage batches, kit issuance, and drill-down stats."
                    icon={Users}
                    color="blue"
                    onClick={() => navigate('/mentor/groups')}
                />
                <ActionCard
                    title="Task Board"
                    desc="Assign technical tasks and monitor progress."
                    icon={TrendingUp}
                    color="indigo"
                    onClick={() => navigate('/mentor/tasks')}
                />
                <ActionCard
                    title="Curriculum"
                    desc="Update course content and module timelines."
                    icon={BookOpen}
                    color="green"
                    onClick={() => navigate('/mentor/curriculum')}
                />
                <ActionCard
                    title="Apply Leave"
                    desc="Submit leave applications and track status."
                    icon={FileText}
                    color="red"
                    onClick={() => navigate('/mentor/leave')}
                />
                <ActionCard
                    title="Community"
                    desc="Discuss with students and other mentors."
                    icon={MessageSquare}
                    color="purple"
                    onClick={() => navigate('/mentor/community')}
                />
                <ActionCard
                    title="Announcements"
                    desc="Broadcast updates and alerts to batches."
                    icon={Megaphone}
                    color="red"
                    onClick={() => navigate('/mentor/announcements')}
                />
                <ActionCard
                    title="Resource Vault"
                    desc="Share study materials and documentation."
                    icon={FolderOpen}
                    color="green"
                    onClick={() => navigate('/mentor/resources')}
                />
                <ActionCard
                    title="Certification Hub"
                    desc="Track student exam readiness and slots."
                    icon={Award}
                    color="amber"
                    onClick={() => navigate('/mentor/certifications')}
                />
                <ActionCard
                    title="1-on-1 Sessions"
                    desc="Schedule personalized student consultations."
                    icon={Video}
                    color="blue"
                    onClick={() => navigate('/mentor/sessions')}
                />
                <ActionCard
                    title="Project Review"
                    desc="Evaluate and grade student submissions."
                    icon={Star}
                    color="purple"
                    onClick={() => navigate('/mentor/projects')}
                />
                <ActionCard
                    title="Kit Tracking"
                    desc="Manage distribution of uniforms and IDs."
                    icon={Package}
                    color="blue"
                    onClick={() => navigate('/mentor/kit-tracking')}
                />
                <ActionCard
                    title="Student Feedback"
                    desc="View session reviews from your trainees."
                    icon={MessageSquare}
                    color="green"
                    onClick={() => navigate('/mentor/feedback')}
                />
                <ActionCard
                    title="Internal Exams"
                    desc="Design quizzes and track student scores."
                    icon={ClipboardList}
                    color="amber"
                    onClick={() => navigate('/mentor/exams')}
                />
            </div>

            {/* Recent Activity Section */}
            <motion.div
                variants={itemVariants}
                className="glass rounded-[3rem] p-8 md:p-10 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
                    <Activity size={300} />
                </div>

                <div className="flex items-center justify-between mb-10 relative z-10">
                    <div>
                        <h2 className="text-2xl font-black dark:text-white tracking-tight flex items-center gap-3">
                            <TrendingUp className="text-brand-orange" />
                            Recent Feedback
                        </h2>
                        <p className="text-sm text-gray-400 font-medium mt-1">Latest mock interview insights</p>
                    </div>
                    <button onClick={() => navigate('/mentor/interviews')} className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-gray-50 dark:bg-white/5 hover:bg-brand-orange/10 hover:text-brand-orange transition-colors">
                        View All
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                    {myInterviews.slice(0, 4).map((interview, idx) => (
                        <motion.div
                            key={interview.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + (idx * 0.1) }}
                            className="group flex items-start gap-5 p-5 rounded-[2rem] bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/5 hover:bg-white dark:hover:bg-brand-surface hover:shadow-soft transition-all duration-300"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-white/10 dark:to-white/5 flex flex-col items-center justify-center shrink-0 border border-white/50 dark:border-white/10">
                                <span className="text-[9px] font-black text-gray-400 leading-none mb-0.5">SCORE</span>
                                <span className={`font-black text-lg leading-none ${interview.score >= 8 ? 'text-green-500' : interview.score >= 5 ? 'text-brand-orange' : 'text-red-500'}`}>
                                    {interview.score}
                                </span>
                            </div>
                            <div className="space-y-1.5 flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold dark:text-white text-base truncate">{interview.type} Interview</h4>
                                    <span className="text-[10px] font-bold text-gray-400 bg-gray-100 dark:bg-white/10 px-2 py-0.5 rounded-full">
                                        {interview.date}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium line-clamp-2 leading-relaxed italic">
                                    "{interview.feedback}"
                                </p>
                            </div>
                        </motion.div>
                    ))}
                    {myInterviews.length === 0 && (
                        <div className="col-span-full py-16 text-center">
                            <Clock className="mx-auto text-gray-200 dark:text-gray-700 mb-4" size={48} />
                            <p className="text-gray-400 dark:text-gray-600 font-bold uppercase tracking-widest text-xs">No Recent Evaluations</p>
                            <button onClick={() => navigate('/mentor/interviews')} className="mt-4 text-brand-orange text-sm font-bold hover:underline">Start an Evaluation</button>
                        </div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default MentorDashboard;
