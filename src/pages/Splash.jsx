import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Splash = () => {
    const navigate = useNavigate();
    const [progress, setProgress] = useState(0);

    // Simulated loading progress
    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + Math.random() * 10;
            });
        }, 150);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (progress === 100) {
            const timer = setTimeout(() => {
                navigate('/roles');
            }, 800);
            return () => clearTimeout(timer);
        }
    }, [progress, navigate]);

    return (
        <div className="fixed inset-0 bg-[#050505] flex items-center justify-center overflow-hidden z-[100]">
            {/* Ambient Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-grid opacity-[0.05]" />
                <motion.div
                    animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-orange/10 blur-[150px] rounded-full mix-blend-screen"
                />
            </div>

            <div className="relative z-10 flex flex-col items-center">
                {/* Logo Reveal - Direct Image with Shadow */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mb-8"
                >
                    {/* Glow behind logo */}
                    <div className="absolute inset-0 bg-brand-orange/20 blur-3xl rounded-full scale-110 animate-pulse-glow" />

                    <motion.img
                        src="https://techwing.org/assets/navbar/logo%20(3).png"
                        alt="TechWing Logo"
                        className="w-64 h-64 md:w-96 md:h-96 object-contain drop-shadow-[0_0_50px_rgba(255,118,0,0.3)] relative z-10"
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                </motion.div>

                {/* Text Sequence */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-center space-y-6"
                >

                    <div className="flex flex-col items-center gap-2">
                        <motion.div
                            className="h-[2px] bg-brand-orange rounded-full"
                            style={{ width: 200 }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
                        />
                        <p className="text-brand-orange/80 font-mono text-xs tracking-[0.4em] uppercase">
                            Visualizing Knowledge
                        </p>
                    </div>
                </motion.div>

                {/* Loading Bar */}
                <div className="absolute bottom-[-150px] w-64 md:w-96 space-y-2">
                    <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                        <span>System Init</span>
                        <span>{Math.min(100, Math.floor(progress))}%</span>
                    </div>
                    <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-brand-orange shadow-[0_0_10px_rgba(255,118,0,0.5)]"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* Version Tag */}
            <div className="absolute bottom-8 text-white/10 text-[10px] font-mono tracking-widest">
                v2.4.0_STABLE
            </div>
        </div>
    );
};

export default Splash;
