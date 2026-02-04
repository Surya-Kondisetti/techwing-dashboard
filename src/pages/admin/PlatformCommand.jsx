import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Zap, Megaphone, ShieldAlert, Settings, Save, AlertCircle, RefreshCw, Server, Send, Globe } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';

const PlatformCommand = () => {
    const { addAuditLog, isMaintenanceMode, toggleMaintenanceMode } = useData();
    const [announcement, setAnnouncement] = useState('');

    const handleToggleMaintenance = () => {
        toggleMaintenanceMode();
        addAuditLog({
            action: 'System Settings Changed',
            user: 'Admin',
            details: `Maintenance Mode set to ${!isMaintenanceMode}`
        });
    };

    const broadcastAnnouncement = (e) => {
        e.preventDefault();
        alert(`Global Broadcast Sent: ${announcement}`);
        addAuditLog({
            action: 'Global Broadcast',
            user: 'Admin',
            details: announcement
        });
        setAnnouncement('');
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Zap className="text-brand-orange" size={32} />
                        Command Center
                    </h1>
                    <p className="text-gray-400 mt-1">Platform-wide governance and global configurations</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest border-r-2 border-brand-orange pr-4 mr-4 mb-1">Server Status</p>
                        <span className="text-green-500 text-xs font-black uppercase tracking-widest flex items-center gap-2">
                            <RefreshCw size={12} className="animate-spin" /> Operational
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Global Broadcast */}
                <div className="glass-card p-10 rounded-[3rem] border border-white/5 relative overflow-hidden bg-gradient-to-br from-brand-orange/5 to-transparent">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                        <Megaphone size={200} />
                    </div>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-4 rounded-2xl bg-brand-orange/20 text-brand-orange"><Megaphone size={28} /></div>
                        <div>
                            <h2 className="text-2xl font-black text-white">Global Broadcast</h2>
                            <p className="text-sm text-gray-500 font-medium italic">Push notifications to all logged-in users</p>
                        </div>
                    </div>

                    <form onSubmit={broadcastAnnouncement} className="space-y-6 relative z-10">
                        <textarea
                            value={announcement}
                            onChange={(e) => setAnnouncement(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-[2rem] p-8 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange h-40 resize-none font-medium placeholder:italic"
                            placeholder="Type a platform-wide message..."
                            required
                        />
                        <Button type="submit" className="w-full bg-brand-orange py-5 shadow-glow shadow-brand-orange/20 text-sm font-black uppercase tracking-widest">
                            <Send size={18} className="mr-2" /> Launch Broadcast
                        </Button>
                    </form>
                </div>

                {/* Critical Controls */}
                <div className="space-y-8">
                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-gradient-to-br from-red-500/10 to-transparent">
                        <div className="flex items-start justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="p-4 rounded-2xl bg-red-500/20 text-red-500"><ShieldAlert size={28} /></div>
                                <div>
                                    <h3 className="text-xl font-black text-white leading-none mb-1">Maintenance Mode</h3>
                                    <p className="text-xs text-gray-500 font-medium">Restricts platform access to Admins only</p>
                                </div>
                            </div>
                            <button
                                onClick={handleToggleMaintenance}
                                className={`w-16 h-8 rounded-full transition-all relative ${isMaintenanceMode ? 'bg-red-500 shadow-glow shadow-red-500/20' : 'bg-gray-800 border border-white/10'}`}
                            >
                                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${isMaintenanceMode ? 'left-9' : 'left-1'}`} />
                            </button>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400">
                            <AlertCircle size={18} />
                            <p className="text-[10px] font-bold uppercase tracking-widest">Warning: This action will force logout all trainees.</p>
                        </div>
                    </div>

                    <div className="glass-card p-10 rounded-[3rem] border border-white/5">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-4 rounded-2xl bg-blue-500/20 text-blue-500"><Settings size={28} /></div>
                            <div>
                                <h3 className="text-xl font-black text-white leading-none mb-1">API Integrations</h3>
                                <p className="text-xs text-gray-500 font-medium">External service connectivity</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {[
                                { name: 'Razorpay Gateway', status: 'Connected', icon: Globe },
                                { name: 'Firebase Database', status: 'Operational', icon: Server },
                                { name: 'Email SMTP Service', status: 'Disconnected', icon: Send }
                            ].map((service, idx) => (
                                <div key={idx} className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                                    <div className="flex items-center gap-4">
                                        <service.icon size={18} className="text-gray-500" />
                                        <span className="text-xs font-bold text-gray-300">{service.name}</span>
                                    </div>
                                    <span className={`text-[9px] font-black uppercase tracking-widest ${service.status === 'Operational' || service.status === 'Connected' ? 'text-green-500' : 'text-red-500'}`}>
                                        {service.status}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <Button variant="outline" className="w-full mt-8 border-white/10 text-xs uppercase tracking-widest h-14">
                            Advanced System Configurations
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlatformCommand;
