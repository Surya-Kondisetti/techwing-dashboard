import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Database, Download, FileText, PieChart, Users, GraduationCap, ArrowRight, Table } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';

const ExportCenter = () => {
    const { users, courses, projectReviews, auditLogs } = useData();

    const exportToCSV = (data, filename) => {
        if (!data || !data.length) return;
        const headers = Object.keys(data[0]).join(',');
        const rows = data.map(obj => Object.values(obj).map(val => `"${val}"`).join(','));
        const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows.join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${filename}_${new Date().getTime()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const datasets = [
        {
            id: 'trainees',
            title: 'Trainee Registry',
            count: users.filter(u => u.role === 'trainee').length,
            icon: GraduationCap,
            color: 'blue',
            data: users.filter(u => u.role === 'trainee')
        },
        {
            id: 'mentors',
            title: 'Mentor Directory',
            count: users.filter(u => u.role === 'mentor').length,
            icon: Users,
            color: 'orange',
            data: users.filter(u => u.role === 'mentor')
        },
        {
            id: 'courses',
            title: 'Curriculum Master',
            count: courses.length,
            icon: FileText,
            color: 'green',
            data: courses
        },
        {
            id: 'audit',
            title: 'System Audit Logs',
            count: auditLogs.length,
            icon: Database,
            color: 'indigo',
            data: auditLogs
        }
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Database className="text-brand-orange" size={32} />
                        Data Export Vault
                    </h1>
                    <p className="text-gray-400 mt-1">Export high-fidelity platform data for offline analysis</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {datasets.map((set) => (
                    <motion.div
                        key={set.id}
                        whileHover={{ scale: 1.02 }}
                        className="glass-card p-10 rounded-[3rem] border border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent group"
                    >
                        <div className="flex justify-between items-start mb-10">
                            <div className={`p-5 rounded-3xl bg-${set.color}-500/10 text-${set.color}-500 border border-${set.color}-500/10`}>
                                <set.icon size={32} />
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none mb-1">Total Records</p>
                                <h3 className="text-3xl font-black text-white leading-none">{set.count}</h3>
                            </div>
                        </div>

                        <h4 className="text-xl font-black text-white mb-2">{set.title}</h4>
                        <p className="text-xs text-gray-500 font-medium mb-10">Full data snapshot including meta-fields and associations.</p>

                        <div className="flex gap-3">
                            <Button
                                onClick={() => exportToCSV(set.data, set.id)}
                                className="flex-1 bg-white text-black hover:bg-brand-orange hover:text-white h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl transition-all"
                            >
                                <Download size={16} className="mr-2" /> Download CSV
                            </Button>
                            <Button
                                variant="outline"
                                className="flex-1 border-white/10 text-[10px] font-black uppercase tracking-widest h-14 rounded-2xl"
                            >
                                <Table size={16} className="mr-2" /> Preview
                            </Button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Quick Summary Section */}
            <div className="glass-card p-10 rounded-[4rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                        <PieChart size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-white">Full Database Dump</h3>
                        <p className="text-sm text-gray-500 font-medium">Download everything into a single encrypted ZIP archive.</p>
                    </div>
                </div>
                <Button className="bg-brand-orange px-10 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                    Request Full Dump
                </Button>
            </div>
        </div>
    );
};

export default ExportCenter;
