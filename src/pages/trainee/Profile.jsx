import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, MapPin, Award, Star, Zap, ShieldCheck } from 'lucide-react';
import Button from '../../components/ui/Button';

const Profile = () => {
    const { user } = useAuth();

    const badges = [
        { name: "Fast Learner", icon: Zap, color: "text-blue-500", bg: "bg-blue-100" },
        { name: "Top Performer", icon: Star, color: "text-brand-orange", bg: "bg-brand-orange/10" },
        { name: "Perfect Attendance", icon: ShieldCheck, color: "text-green-500", bg: "bg-green-100" },
        { name: "Tech Enthusiast", icon: Award, color: "text-purple-500", bg: "bg-purple-100" }
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Profile Header Card */}
            <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="h-32 bg-gradient-to-r from-brand-orange to-brand-yellow relative">
                    <div className="absolute -bottom-12 left-8 p-1 bg-white dark:bg-gray-800 rounded-full shadow-lg">
                        <img
                            src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'User'}`}
                            className="w-24 h-24 rounded-full object-cover"
                            alt="Profile"
                        />
                    </div>
                </div>
                <div className="pt-16 pb-8 px-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div>
                        <h1 className="text-3xl font-black dark:text-white tracking-tight">{user?.name}</h1>
                        <p className="text-gray-500 font-medium">{user?.enrolledCourse || 'Technology Trainee'}</p>
                        <div className="flex gap-4 mt-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                            <div className="flex items-center gap-1"><MapPin size={14} /> Pune, India</div>
                            <div className="flex items-center gap-1"><Zap size={14} className="text-brand-orange" /> 1,250 XP</div>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <div className="text-center px-4 py-2 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                            <p className="text-xs text-gray-400 font-bold">CERTIFICATES</p>
                            <p className="text-xl font-black dark:text-white">02</p>
                        </div>
                        <div className="text-center px-4 py-2 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                            <p className="text-xs text-gray-400 font-bold">ATTENDANCE</p>
                            <p className="text-xl font-black dark:text-white">94%</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Badges Section */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <h3 className="font-bold dark:text-white mb-6">Achievement Badges</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {badges.map((badge, i) => (
                                <div key={i} className="flex flex-col items-center text-center group cursor-pointer">
                                    <div className={`w-14 h-14 ${badge.bg} rounded-2xl flex items-center justify-center ${badge.color} mb-2 group-hover:scale-110 transition-transform`}>
                                        <badge.icon size={26} />
                                    </div>
                                    <span className="text-[10px] font-bold dark:text-gray-400 leading-tight">{badge.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Account Details */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <h3 className="font-bold dark:text-white mb-6 text-xl">Account Settings</h3>
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-transparent dark:border-gray-800 dark:text-white">
                                        <User size={18} className="text-brand-orange" />
                                        <span>{user?.name}</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-transparent dark:border-gray-800 dark:text-white">
                                        <Mail size={18} className="text-brand-orange" />
                                        <span>{user?.email}</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Phone Number</label>
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-transparent dark:border-gray-800 dark:text-white">
                                        <Phone size={18} className="text-brand-orange" />
                                        <span>+91 98765 43210</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Account Recovery</label>
                                    <Button variant="secondary" className="w-full !rounded-xl !p-2 !text-xs">Configure</Button>
                                </div>
                            </div>

                            <div className="pt-6 border-t dark:border-gray-700 flex justify-end gap-3">
                                <Button variant="secondary">Change Password</Button>
                                <Button>Save Preferences</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
