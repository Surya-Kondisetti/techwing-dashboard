import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const DashboardLayout = () => {
    const { user } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const reduce = false; // useReducedMotion removed in v11

    return (
        <div className="min-h-screen bg-[#020202] text-white relative overflow-x-hidden">
            {/* --- Architectural Background (Shared with Role/Login) --- */}
            <div className="fixed inset-0 opacity-[0.1] pointer-events-none z-0">
                <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white to-transparent" />
                <div className="absolute right-1/4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white to-transparent" />
                <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />
                <div className="absolute bottom-1/3 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />
            </div>

            {/* Ambient Spotlights */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-brand-orange/5 blur-[120px] rounded-full animate-float" />
                <div className="absolute bottom-[-20%] right-[20%] w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full animate-float" />
            </div>

            {/* Desktop Sidebar (Floating Style) */}
            <div className="hidden md:block fixed left-4 top-4 bottom-4 w-64 z-50">
                <Sidebar role={user?.role} />
            </div>

            {/* Mobile Sidebar Overlay & Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black z-40 md:hidden"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed left-0 top-0 bottom-0 w-72 z-50 md:hidden bg-[#0A0A0B] border-r border-white/10"
                        >
                            <Sidebar role={user?.role} isMobile={true} onClose={() => setMobileMenuOpen(false)} />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Mobile Header */}
            <header className="md:hidden h-16 border-b border-white/10 flex items-center justify-between px-4 fixed top-0 w-full z-30 bg-[#020202]/80 backdrop-blur-md">
                <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-brand-orange to-brand-yellow rounded-lg flex items-center justify-center mr-3 shadow-glow">
                        <span className="text-white font-bold">T</span>
                    </div>
                    <span className="font-bold text-lg text-white">TechWing</span>
                </div>
                <button onClick={() => setMobileMenuOpen(true)} className="p-2 text-gray-400 hover:text-white">
                    <Menu />
                </button>
            </header>

            {/* Main Content Area - Centered & Premium */}
            <main className="md:ml-[18rem] p-4 md:p-8 min-h-screen relative z-10">
                <div className="max-w-7xl mx-auto w-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={window.location.pathname}
                            initial={reduce ? false : { opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? false : { opacity: 0, y: -15 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
