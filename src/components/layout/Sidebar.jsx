import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard, Users, GraduationCap, BarChart2,
    CalendarCheck, Award, FileText, Settings, LogOut, BookOpen, X, MessageCircle, TrendingUp, Megaphone, FolderOpen, Video, Star, Package, MessageSquare, ClipboardList, Sparkles,
    DollarSign, History, Zap, Layers, Database, Palette, Lock, Shield, Bell, Target, Share2, HelpCircle, Briefcase, Calendar as CalendarIcon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const Sidebar = ({ role, isMobile, onClose }) => {
    const { logout, user } = useAuth();

    const adminLinks = [
        { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
        { path: '/admin/trainees', icon: GraduationCap, label: 'Trainees' },
        { path: '/admin/mentors', icon: Users, label: 'Mentors' },
        { path: '/admin/courses', icon: BookOpen, label: 'Courses' },
        { path: '/admin/attendance', icon: CalendarCheck, label: 'Attendance' },
        { path: '/admin/leave', icon: FileText, label: 'Leave Requests' },
        { path: '/admin/placements', icon: TrendingUp, label: 'Placements' },
        { path: '/admin/certification', icon: Award, label: 'Certifications' },
        { path: '/admin/finance', icon: DollarSign, label: 'Financial Hub' },
        { path: '/admin/audit', icon: History, label: 'Audit Logs' },
        { path: '/admin/command', icon: Zap, label: 'Command Center' },
        { path: '/admin/support', icon: MessageSquare, label: 'Support Hub' },
        { path: '/admin/bulk', icon: Layers, label: 'Bulk Operations' },
        { path: '/admin/export', icon: Database, label: 'Data Vault' },
        { path: '/admin/branding', icon: Palette, label: 'Branding' },
        { path: '/admin/permissions', icon: Lock, label: 'Governance' },
        { path: '/admin/security', icon: Shield, label: 'Security Center' },
        { path: '/admin/notifications', icon: Bell, label: 'Notifications' },
        { path: '/admin/placements/analytics', icon: Target, label: 'Placement Insights' },
        { path: '/admin/integrations', icon: Share2, label: 'Integrations' },
        { path: '/admin/help', icon: HelpCircle, label: 'Admin Help' },
        { path: '/admin/analytics', icon: BarChart2, label: 'Analytics' },
    ];

    const mentorLinks = [
        { path: '/mentor', icon: LayoutDashboard, label: 'Dashboard', end: true },
        { path: '/mentor/attendance', icon: CalendarCheck, label: 'Mark Attendance' },
        { path: '/mentor/groups', icon: Users, label: 'Student Groups' },
        { path: '/mentor/curriculum', icon: BookOpen, label: 'Curriculum' },
        { path: '/mentor/tasks', icon: TrendingUp, label: 'Task Board' },
        { path: '/mentor/interviews', icon: FileText, label: 'Mock Interviews' },
        { path: '/mentor/batch-updates', icon: CalendarCheck, label: 'Daily Updates' },
        { path: '/mentor/leave', icon: FileText, label: 'Apply Leave' },
        { path: '/mentor/community', icon: MessageCircle, label: 'Community' },
        { path: '/mentor/announcements', icon: Megaphone, label: 'Announcements' },
        { path: '/mentor/resources', icon: FolderOpen, label: 'Resource Vault' },
        { path: '/mentor/certifications', icon: Award, label: 'Certification Hub' },
        { path: '/mentor/sessions', icon: Video, label: '1-on-1 Sessions' },
        { path: '/mentor/projects', icon: Star, label: 'Project Review' },
        { path: '/mentor/kit-tracking', icon: Package, label: 'Kit Tracking' },
        { path: '/mentor/feedback', icon: MessageSquare, label: 'Student Feedback' },
        { path: '/mentor/exams', icon: ClipboardList, label: 'Internal Exams' },
        { path: '/mentor/payroll', icon: Award, label: 'Payroll' },
    ];

    const traineeLinks = [
        { path: '/trainee', icon: LayoutDashboard, label: 'Home', end: true },
        { path: '/trainee/courses', icon: BookOpen, label: 'My Courses' },
        { path: '/trainee/tasks', icon: ClipboardList, label: 'Mission Board' },
        { path: '/trainee/jobs', icon: Briefcase, label: 'Career Portal' },
        { path: '/trainee/roadmap', icon: Target, label: 'Career Roadmap' },
        { path: '/trainee/resources', icon: FolderOpen, label: 'Resources' },
        { path: '/trainee/certification', icon: Award, label: 'My Certificates' },
        { path: '/trainee/calendar', icon: CalendarIcon, label: 'Timeline' },
        { path: '/trainee/support', icon: MessageSquare, label: 'Help Desk' },
        { path: '/trainee/resume', icon: FileText, label: 'Resume Builder' },
        { path: '/trainee/community', icon: Users, label: 'Community' },
        { path: '/trainee/chat', icon: MessageCircle, label: 'ChatBuddy AI' },
        { path: '/trainee/games', icon: Sparkles, label: 'Game Center' },
        { path: '/trainee/daily-updates', icon: TrendingUp, label: 'Daily Status' },
        { path: '/trainee/extracurriculars', icon: FolderOpen, label: 'Extra Curriculars' },
        { path: '/trainee/profile', icon: Settings, label: 'Profile' },
    ];

    let links = [];
    if (role === 'admin') links = adminLinks;
    else if (role === 'mentor') links = mentorLinks;
    else if (role === 'trainee') links = traineeLinks;

    return (
        <aside className={`h-full w-full bg-[#0A0A0B]/80 backdrop-blur-2xl border border-white/10 flex flex-col transition-all duration-300 md:rounded-[2rem] overflow-hidden ${!isMobile ? '' : ''}`}>
            {/* Logo */}
            <div className="h-24 flex items-center justify-between px-6 pt-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center transform hover:scale-105 transition-transform duration-300 group">
                        <span className="text-white font-black text-xl group-hover:text-brand-orange transition-colors">T</span>
                    </div>
                    <div>
                        <span className="text-lg font-black tracking-tight text-white">
                            Tech<span className="text-brand-orange">Wing</span>
                        </span>
                    </div>
                </div>
                {isMobile && (
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <X size={24} />
                    </button>
                )}
            </div>

            {/* Nav Links */}
            <nav className="flex-1 overflow-y-auto py-2 px-4 space-y-1 scrollbar-hide">
                {links.map((link, idx) => (
                    <motion.div
                        key={link.path}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 + 0.1 }}
                    >
                        <NavLink
                            to={link.path}
                            end={link.end}
                            onClick={isMobile ? onClose : undefined}
                            className={({ isActive }) => `
                                flex items-center px-4 py-3.5 rounded-2xl transition-all duration-300 group relative overflow-hidden font-medium text-sm
                                ${isActive
                                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    {link.icon && <link.icon size={18} className={`mr-4 transition-transform group-hover:scale-110 duration-300 ${isActive ? 'scale-110' : ''}`} />}
                                    <span className="tracking-wide">{link.label}</span>

                                    {/* Subtle active indicator if needed */}
                                    {isActive && <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                                </>
                            )}
                        </NavLink>
                    </motion.div>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="p-4 m-2 bg-white/5 rounded-[1.5rem] border border-white/5 space-y-2">
                <div className="px-2 py-3 mb-2">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <img
                                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'User'}`}
                                alt="User"
                                className="w-10 h-10 rounded-full border-2 border-brand-orange/20"
                            />
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#1A1A1D] rounded-full"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-white truncate">
                                {user?.name || 'Guest'}
                            </p>
                            <p className="text-[10px] uppercase font-black tracking-wider text-gray-500 truncate">
                                {user?.role || 'Viewer'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1">
                    <button
                        onClick={logout}
                        className="flex items-center justify-center gap-3 p-4 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-2xl transition-all border border-transparent hover:border-red-500/20 w-full group"
                    >
                        <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-xs font-black uppercase tracking-widest">Logout System</span>
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
