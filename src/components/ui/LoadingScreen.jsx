import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
    const reduce = false;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0A0A0B]">
            <div className="relative flex flex-col items-center">
                {/* Pulsing Outer Ring */}
                <motion.div
                    animate={reduce ? { opacity: 0.5 } : {
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={reduce ? { duration: 0 } : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-brand-orange to-brand-yellow blur-xl"
                />

                {/* Logo Box */}
                <motion.div
                    initial={reduce ? false : { rotate: -10, scale: 0.9 }}
                    animate={reduce ? {} : { rotate: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-20 h-20 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex items-center justify-center z-10 border border-white/20"
                >
                    <span className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-br from-brand-orange to-brand-yellow">T</span>
                </motion.div>

                {/* Loading Text */}
                <div className="mt-8 flex flex-col items-center space-y-3">
                    <h2 className="text-xl font-bold dark:text-white tracking-widest uppercase">TechWing</h2>
                    <div className="w-48 h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                            initial={reduce ? false : { x: '-100%' }}
                            animate={reduce ? { x: 0 } : { x: '100%' }}
                            transition={reduce ? { duration: 0 } : { duration: 1.5, repeat: Infinity, ease: "linear" }}
                            className="w-full h-full bg-gradient-to-r from-transparent via-brand-orange to-transparent"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;
