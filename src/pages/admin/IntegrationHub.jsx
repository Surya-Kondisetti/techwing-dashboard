import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Share2, Key, Globe, Code, Copy, RefreshCw, Trash2, Plus, Check, ShieldCheck } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const IntegrationHub = () => {
    const { addAuditLog } = useData();
    const [keys, setKeys] = useState([
        { id: 1, name: 'Razorpay Production', key: 'rzp_live_********9281', status: 'active', lastUsed: '2 mins ago' },
        { id: 2, name: 'Firebase Admin SDK', key: 'fb_secret_********k212', status: 'active', lastUsed: '1 hour ago' },
        { id: 3, name: 'SendGrid Email API', key: 'sg.********91283', status: 'revoked', lastUsed: 'Never' }
    ]);

    const [isGenerating, setIsGenerating] = useState(false);

    const handleRevoke = (id, name) => {
        setKeys(keys.map(k => k.id === id ? { ...k, status: 'revoked' } : k));
        addAuditLog({
            action: 'API Key Revoked',
            user: 'Admin',
            details: `Revoked access for ${name}.`
        });
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Share2 className="text-brand-orange" size={32} />
                        Integration Hub
                    </h1>
                    <p className="text-gray-400 mt-1">Manage API connections, webhooks, and third-party syncs</p>
                </div>
                <Button className="bg-brand-orange px-8 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3">
                    <Plus size={18} /> Provision New Key
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Status Overview */}
                <div className="lg:col-span-2 glass-card p-10 rounded-[3rem] border border-white/5 space-y-10">
                    <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                        <Key className="text-blue-500" />
                        <h2 className="text-xl font-black text-white uppercase tracking-tight">Access Tokens</h2>
                    </div>

                    <div className="space-y-4">
                        {keys.map(k => (
                            <div key={k.id} className="p-6 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-between group">
                                <div className="flex items-center gap-6">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${k.status === 'active' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-red-500/10 border-red-500/20 text-red-500'
                                        }`}>
                                        <Code size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold mb-1">{k.name}</h4>
                                        <div className="flex items-center gap-4">
                                            <p className="text-xs font-mono text-gray-500">{k.key}</p>
                                            <span className="text-[10px] font-black text-gray-700 uppercase tracking-widest">Last used {k.lastUsed}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all"><Copy size={16} /></button>
                                    {k.status === 'active' && (
                                        <button
                                            onClick={() => handleRevoke(k.id, k.name)}
                                            className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Webhooks Section */}
                <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-gradient-to-br from-brand-orange/5 to-transparent flex flex-col">
                    <div className="flex items-center gap-4 mb-8">
                        <Globe className="text-brand-orange" />
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">Active Webhooks</h3>
                    </div>

                    <div className="space-y-6 flex-1">
                        <WebhookItem url="https://hooks.slack.com/services/..." label="Slack Notifications" status="active" />
                        <WebhookItem url="https://api.techwing.com/v1/sync" label="CRM Sync" status="failing" />
                    </div>

                    <Button variant="outline" className="w-full mt-10 border-white/10 text-[10px] h-14 uppercase tracking-widest">
                        Configure Webhooks
                    </Button>
                </div>
            </div>

            {/* API Documentation Quick Link */}
            <div className="glass-card p-10 rounded-[4rem] border border-white/5 bg-black/40 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-blue-500 border border-white/10">
                        <ShieldCheck size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-white">Developer Sandbox</h3>
                        <p className="text-sm text-gray-500 font-medium">Test your integrations in a safe environment without affecting production data.</p>
                    </div>
                </div>
                <Button className="border border-white/10 px-10 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">
                    Access Sandbox
                </Button>
            </div>
        </div>
    );
};

const WebhookItem = ({ url, label, status }) => (
    <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
        <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-white tracking-tight">{label}</span>
            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${status === 'active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                }`}>
                {status}
            </span>
        </div>
        <p className="text-[10px] font-mono text-gray-500 truncate">{url}</p>
    </div>
);

export default IntegrationHub;
