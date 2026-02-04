import React from 'react';
import { Settings, RefreshCw, Clock, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Maintenance = () => {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6 text-center overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-orange/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />

            <div className="max-w-xl relative z-10">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-32 h-32 bg-brand-orange/10 rounded-[3rem] border border-brand-orange/20 flex items-center justify-center mx-auto mb-10 text-brand-orange"
                >
                    <Settings className="animate-[spin_10s_linear_infinite]" size={64} />
                </motion.div>

                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl font-black text-white mb-6 uppercase tracking-tighter"
                >
                    System <span className="text-brand-orange">Upgrade</span> In Progress
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg text-gray-400 font-medium mb-12 leading-relaxed"
                >
                    We're currently performing scheduled maintenance to bring you new features and improved performance. We'll be back shortly!
                </motion.p>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                >
                    <div className="glass-card px-8 py-6 rounded-3xl border border-white/5 bg-white/[0.02] flex items-center gap-4">
                        <Clock className="text-brand-orange" size={24} />
                        <div className="text-left">
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Estimated Return</p>
                            <h4 className="text-white font-bold">12:30 PM (IST)</h4>
                        </div>
                    </div>
                    <div className="glass-card px-8 py-6 rounded-3xl border border-white/5 bg-white/[0.02] flex items-center gap-4">
                        <RefreshCw className="text-blue-500" size={24} />
                        <div className="text-left">
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">System Status</p>
                            <h4 className="text-white font-bold">Maintenance</h4>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-16 flex flex-col items-center gap-4"
                >
                    <p className="text-xs text-gray-600 font-bold uppercase tracking-[0.3em]">Stay updated on social</p>
                    <div className="flex gap-4">
                        <SocialIcon />
                        <SocialIcon />
                        <SocialIcon />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

const SocialIcon = () => (
    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-brand-orange hover:border-brand-orange/30 transition-all cursor-pointer">
        <ExternalLink size={16} />
    </div>
);

export default Maintenance;
