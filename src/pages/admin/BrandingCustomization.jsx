import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Palette, Layout, Globe, Image as ImageIcon, Check, RefreshCw, Smartphone, Monitor } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';

const BrandingCustomization = () => {
    const { addAuditLog } = useData();
    const [branding, setBranding] = useState({
        name: 'TechWing Learn',
        tagline: 'Empowering the next generation of Tech Leaders',
        primaryColor: '#FF7600',
        darkMode: true,
        logoScale: 1.0
    });

    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            addAuditLog({
                action: 'Platform Branding Updated',
                user: 'Admin',
                details: `Updated platform name to ${branding.name} and theme colors.`
            });
        }, 1000);
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Palette className="text-brand-orange" size={32} />
                        Identity & Branding
                    </h1>
                    <p className="text-gray-400 mt-1">Customize the look and feel of your platform</p>
                </div>
                <Button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-brand-orange px-8 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3"
                >
                    {isSaving ? <RefreshCw size={18} className="animate-spin" /> : <Check size={18} />}
                    {isSaving ? 'Applying Changes...' : 'Save Configuration'}
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Visual Settings */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="glass-card p-10 rounded-[3rem] border border-white/5 space-y-10">
                        <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                            <Layout className="text-blue-500" />
                            <h2 className="text-xl font-black text-white uppercase tracking-tight">Core Identity</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-4">Platform Name</label>
                                <input
                                    type="text"
                                    value={branding.name}
                                    onChange={(e) => setBranding({ ...branding, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm focus:ring-2 focus:ring-brand-orange outline-none"
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-4">Brand Accent Color</label>
                                <div className="flex gap-4">
                                    <input
                                        type="color"
                                        value={branding.primaryColor}
                                        onChange={(e) => setBranding({ ...branding, primaryColor: e.target.value })}
                                        className="w-16 h-14 bg-transparent border-none outline-none cursor-pointer"
                                    />
                                    <input
                                        type="text"
                                        value={branding.primaryColor}
                                        className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm uppercase font-mono"
                                        readOnly
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest pl-4">Platform Tagline</label>
                            <input
                                type="text"
                                value={branding.tagline}
                                onChange={(e) => setBranding({ ...branding, tagline: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm focus:ring-2 focus:ring-brand-orange outline-none"
                            />
                        </div>
                    </div>

                    <div className="glass-card p-10 rounded-[3rem] border border-white/5">
                        <div className="flex items-center gap-4 border-b border-white/5 pb-6 mb-10">
                            <ImageIcon className="text-green-500" />
                            <h2 className="text-xl font-black text-white uppercase tracking-tight">Assets & Media</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-6">
                                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 border-dashed flex flex-col items-center justify-center text-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                                        <Globe size={32} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-white mb-1">Company Logo</p>
                                        <p className="text-[10px] text-gray-500">PNG, SVG or WEBP (Max 2MB)</p>
                                    </div>
                                    <Button variant="outline" size="sm" className="border-white/10 text-[9px] uppercase tracking-[0.2em]">Upload Logo</Button>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 border-dashed flex flex-col items-center justify-center text-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                                        <Smartphone size={32} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-white mb-1">Favicon Icon</p>
                                        <p className="text-[10px] text-gray-500">ICO or PNG (32x32px)</p>
                                    </div>
                                    <Button variant="outline" size="sm" className="border-white/10 text-[9px] uppercase tracking-[0.2em]">Upload Icon</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preview Simulation */}
                <div className="space-y-8">
                    <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-[#050505] overflow-hidden min-h-[500px]">
                        <div className="flex items-center justify-between mb-10">
                            <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest">Live Preview</h3>
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                <div className="w-3 h-3 rounded-full bg-green-500/20" />
                            </div>
                        </div>

                        <div className="space-y-8">
                            {/* Simulator Sidebar */}
                            <div className="flex gap-4">
                                <div className="w-12 h-64 bg-white/5 rounded-2xl" />
                                <div className="flex-1 space-y-6">
                                    <div className="flex justify-between items-center">
                                        <div className="h-4 w-32 bg-white/10 rounded-full" />
                                        <div className="w-8 h-8 rounded-full" style={{ backgroundColor: branding.primaryColor }} />
                                    </div>
                                    <div className="space-y-3">
                                        <h4 className="text-2xl font-black text-white leading-none" style={{ color: branding.primaryColor }}>
                                            {branding.name}
                                        </h4>
                                        <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">{branding.tagline}</p>
                                    </div>

                                    <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                                        <div className="h-2 w-full bg-white/5 rounded-full mb-4 overflow-hidden">
                                            <div className="h-full w-2/3" style={{ backgroundColor: branding.primaryColor }} />
                                        </div>
                                        <div className="flex justify-between">
                                            <div className="h-2 w-12 bg-white/10 rounded-full" />
                                            <div className="h-2 w-8 bg-white/10 rounded-full" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="h-20 rounded-2xl bg-white/5 border border-white/5" />
                                        <div className="h-20 rounded-2xl bg-white/5 border border-white/5" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/5 text-center">
                            <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-2">
                                <Monitor size={12} /> Responsive Desktop View
                            </p>
                        </div>
                    </div>

                    <div className="glass-card p-8 rounded-[3rem] border border-white/5 bg-brand-orange/10">
                        <h4 className="text-sm font-black text-white mb-2 uppercase tracking-wide">Pro Tip</h4>
                        <p className="text-xs text-gray-400 leading-relaxed italic">Changes to accent colors and platform name will reflect across all user dashboards including Login and Signup pages.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrandingCustomization;
