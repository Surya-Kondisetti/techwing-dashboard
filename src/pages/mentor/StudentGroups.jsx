import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Users, Search, Filter, CheckCircle2, XCircle, Shirt, MoreHorizontal, Calendar } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';

const StudentGroups = () => {
    const { users, courses } = useData();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('All');

    // Filter trainees
    const trainees = users.filter(u => u.role === 'trainee');

    const filteredTrainees = trainees.filter(t => {
        const matchesSearch = (t.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
            (t.id || "").toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCourse = selectedCourse === 'All' || t.enrolledCourse === selectedCourse;
        return matchesSearch && matchesCourse;
    });

    // Mock Group Stats
    const groups = courses.map(c => ({
        name: c.title,
        students: trainees.filter(t => t.enrolledCourse === c.title).length,
        avgAttendance: 88,
        status: 'Active'
    }));

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Users className="text-brand-orange" size={32} />
                        Student Groups
                    </h1>
                    <p className="text-gray-400 mt-1">Manage your batches and track student kit distribution</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="border-white/10 text-white">
                        <Calendar size={18} className="mr-2" />
                        Export Attendance
                    </Button>
                </div>
            </div>

            {/* Batch Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {groups.map((group, idx) => (
                    <motion.div
                        key={group.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-[#0A0A0B] border border-white/5 rounded-3xl p-6 hover:border-brand-orange/30 transition-all cursor-pointer group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-brand-orange transition-colors">
                                <Users size={24} />
                            </div>
                            <span className="px-2 py-1 bg-green-500/10 text-green-500 text-[8px] font-black uppercase tracking-widest rounded">
                                {group.status}
                            </span>
                        </div>
                        <h3 className="font-bold text-white text-lg mb-1 truncate">{group.name}</h3>
                        <div className="flex items-center gap-4 mt-4">
                            <div className="flex-1">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Students</p>
                                <p className="text-xl font-black text-white">{group.students}</p>
                            </div>
                            <div className="flex-1">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Avg Att.</p>
                                <p className="text-xl font-black text-green-500">{group.avgAttendance}%</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Detailed Student List */}
            <div className="bg-[#0A0A0B] border border-white/5 rounded-[2.5rem] overflow-hidden">
                <div className="p-8 border-b border-white/5 flex flex-col md:flex-row justify-between gap-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name or ID..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <Filter size={18} className="text-gray-500" />
                        <select
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                        >
                            <option value="All">All Batches</option>
                            {courses.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                            <tr>
                                <th className="px-8 py-4">Trainee</th>
                                <th className="px-8 py-4">Course</th>
                                <th className="px-8 py-4">Attendance</th>
                                <th className="px-8 py-4">T-Shirt Issued</th>
                                <th className="px-8 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredTrainees.map((trainee) => (
                                <tr key={trainee.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <img src={trainee.avatar} className="w-10 h-10 rounded-full border border-white/10" alt="" />
                                            <div>
                                                <p className="text-sm font-bold text-white">{trainee.name}</p>
                                                <p className="text-[10px] text-gray-500 font-mono">{trainee.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-xs text-gray-400">{trainee.enrolledCourse}</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full ${trainee.attendance >= 85 ? 'bg-green-500' : 'bg-red-500'}`}
                                                    style={{ width: `${trainee.attendance}%` }}
                                                />
                                            </div>
                                            <span className={`text-xs font-bold ${trainee.attendance >= 85 ? 'text-green-500' : 'text-red-500'}`}>
                                                {trainee.attendance}%
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <button className={`flex items-center gap-2 px-3 py-1 rounded-full transition-all ${trainee.attendance > 70
                                            ? 'bg-brand-orange/10 text-brand-orange border border-brand-orange/20'
                                            : 'bg-white/5 text-gray-500 border border-white/5 grayscale'
                                            }`}>
                                            <Shirt size={14} />
                                            <span className="text-[8px] font-black uppercase tracking-widest">
                                                {trainee.attendance > 70 ? 'ISSUED' : 'PENDING'}
                                            </span>
                                        </button>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="p-2 text-gray-500 hover:text-white transition-colors">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentGroups;
