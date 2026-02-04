import React from 'react';
import { useData } from '../../context/DataContext';
import { Shield, ShieldAlert, Monitor, Globe, Lock, Key, AlertTriangle, Eye, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const SecurityCenter = () => {
    const { securityLogs } = useData();

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Shield className="text-brand-orange" size={32} />
                        Security Command
                    </h1>
                    <p className="text-gray-400 mt-1">Monitor platform integrity and suspicious activities</p>
                </div>
                <div className="flex items-center gap-4">
                    <span className="px-4 py-2 bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-500/20 flex items-center gap-2">
                        <Shield size={14} /> Firewall Active
                    </span>
                    <button className="p-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
                        <RefreshCw size={18} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <SecurityStat title="Failed Logins" value="23" level="high" icon={ShieldAlert} />
                <SecurityStat title="Active Sessions" value="142" level="low" icon={Monitor} />
                <SecurityStat title="IP Blocks" value="08" level="medium" icon={Globe} />
            </div>

            <div className="glass-card rounded-[3rem] border border-white/5 overflow-hidden">
                <div className="p-10 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Eye className="text-brand-orange" size={24} />
                        <h2 className="text-xl font-black text-white uppercase tracking-tight">Access Logs</h2>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.01]">
                                <th className="px-10 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Event</th>
                                <th className="px-10 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">User/Target</th>
                                <th className="px-10 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">IP Address</th>
                                <th className="px-10 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Status</th>
                                <th className="px-10 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none text-right">Date/Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {securityLogs.map((log) => (
                                <tr key={log.id} className="group hover:bg-white/[0.01] transition-all">
                                    <td className="px-10 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg ${log.status === 'high' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
                                                <Key size={14} />
                                            </div>
                                            <span className="text-sm font-bold text-white">{log.event}</span>
                                        </div>
                                    </td>
                                    <td className="px-10 py-6 text-sm text-gray-400 font-medium">{log.user}</td>
                                    <td className="px-10 py-6 text-xs font-mono text-gray-600 font-bold">{log.ip}</td>
                                    <td className="px-10 py-6">
                                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${log.status === 'high' ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'
                                            }`}>
                                            {log.status === 'high' ? 'High Risk' : 'Low Risk'}
                                        </span>
                                    </td>
                                    <td className="px-10 py-6 text-right text-[10px] font-black text-gray-600 uppercase tracking-widest">
                                        {new Date(log.date).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-gradient-to-br from-red-500/5 to-transparent">
                    <div className="flex items-center gap-4 mb-8">
                        <Lock className="text-red-500" />
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">Security Policies</h3>
                    </div>
                    <div className="space-y-6">
                        <PolicyToggle label="Two-Factor Authentication (2FA)" desc="Force 2FA for all Mentor accounts" active={true} />
                        <PolicyToggle label="Automatic Session Timeout" desc="Log out users after 30 mins of inactivity" active={true} />
                        <PolicyToggle label="IP Whitelisting" desc="Restrict Admin access to specific network IPs" active={false} />
                    </div>
                </div>

                <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-gradient-to-br from-blue-500/5 to-transparent">
                    <div className="flex items-center gap-4 mb-8">
                        <AlertTriangle className="text-blue-500" />
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">Privacy Compliance</h3>
                    </div>
                    <div className="space-y-6">
                        <PolicyToggle label="GDPR Data Export" desc="Allow users to download their personal data" active={true} />
                        <PolicyToggle label="Auto-Delete Logs" desc="Purge system logs every 90 days" active={false} />
                        <PolicyToggle label="Trainee Privacy" desc="Hide personal details from other trainees" active={true} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const SecurityStat = ({ title, value, level, icon: Icon }) => (
    <div className={`glass-card p-8 rounded-[2.5rem] border border-white/5 bg-gradient-to-br ${level === 'high' ? 'from-red-500/10' : level === 'medium' ? 'from-orange-500/10' : 'from-green-500/10'
        } to-transparent`}>
        <div className="flex justify-between items-start mb-4">
            <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 ${level === 'high' ? 'text-red-500' : level === 'medium' ? 'text-orange-500' : 'text-green-500'
                }`}>
                <Icon size={24} />
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${level === 'high' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-green-500/10 text-green-500 border-green-500/20'
                }`}>
                {level === 'high' ? 'Critical' : 'Stable'}
            </span>
        </div>
        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-3xl font-black text-white">{value}</h3>
    </div>
);

const PolicyToggle = ({ label, desc, active }) => (
    <div className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10">
        <div>
            <h4 className="text-sm font-bold text-white mb-1">{label}</h4>
            <p className="text-[10px] text-gray-500 font-medium">{desc}</p>
        </div>
        <button className={`w-12 h-6 rounded-full transition-all relative ${active ? 'bg-brand-orange shadow-glow shadow-brand-orange/20' : 'bg-gray-800'}`}>
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${active ? 'left-6.5' : 'left-0.5'}`} />
        </button>
    </div>
);

export default SecurityCenter;
