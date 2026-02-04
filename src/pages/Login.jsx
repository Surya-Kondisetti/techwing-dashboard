import React, { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { ArrowLeft, Send, Loader2, AlertCircle, Sparkles, KeyRound, ShieldCheck, Mail } from 'lucide-react';

const ROTATION_RANGE = 20;
const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

const Login = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { login } = useAuth();
    const role = location.state?.role || 'trainee';

    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    // Tilt Logic
    const cardRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const xSpring = useSpring(x);
    const ySpring = useSpring(y);
    const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e) => {
        // Global mouse move for background parallax
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        setMousePos({ x: (clientX - centerX) / 50, y: (clientY - centerY) / 50 });

        // Card Tilt
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = (e.clientX - rect.left) * ROTATION_RANGE / width - HALF_ROTATION_RANGE;
        const mouseY = (e.clientY - rect.top) * ROTATION_RANGE / height - HALF_ROTATION_RANGE;
        const rX = (mouseY / height) * -ROTATION_RANGE;
        const rY = (mouseX / width) * ROTATION_RANGE;
        x.set(rX);
        y.set(rY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const handleLogin = async (e) => {
        if (e) e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(role, { email: identifier, password });
        } catch (err) {
            setError(err.message || 'Authentication Failed');
        } finally {
            setLoading(false);
        }
    };

    const getDemoHint = () => {
        if (role === 'admin') return "admin@techwing.com";
        if (role === 'mentor') return "sarah@techwing.com";
        return "alice@student.com";
    };

    return (
        <div
            className="min-h-screen bg-[#020202] flex items-center justify-center p-6 relative overflow-hidden perspective-[1000px]"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-grid opacity-[0.05]" />

                {/* Parallax Orbs */}
                <div
                    className="absolute top-[-20%] left-[20%] w-[800px] h-[800px] bg-brand-orange/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-glow"
                    style={{ transform: `translate(${mousePos.x * -2}px, ${mousePos.y * -2}px)` }}
                />
                <div
                    className="absolute bottom-[-20%] right-[20%] w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-glow"
                    style={{ transform: `translate(${mousePos.x * 2}px, ${mousePos.y * 2}px)` }}
                />
            </div>

            <motion.div
                ref={cardRef}
                style={{ transform, transformStyle: "preserve-3d" }}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="relative bg-black/40 backdrop-blur-xl rounded-[3rem] border border-white/10 shadow-2xl w-full max-w-md p-10 overflow-hidden group"
            >
                {/* Holographic Border Effect */}
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-white/10 via-transparent to-brand-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ transform: "translateZ(50px)" }} />

                {/* Background Glow */}
                <div className="absolute -top-32 -left-32 w-64 h-64 bg-brand-orange/20 blur-[80px] rounded-full pointer-events-none" />

                {/* Content Layer */}
                <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
                    {/* Header */}
                    <div className="flex flex-col items-center mb-10">
                        <div className="w-20 h-20 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl flex items-center justify-center shadow-glass mb-6 group-hover:scale-110 transition-transform duration-500">
                            <ShieldCheck className="text-white drop-shadow-lg" size={40} />
                        </div>
                        <div className="text-center">
                            <h2 className="text-4xl font-black text-white tracking-tighter mb-2 capitalize">{role} Portal</h2>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">Secure Connection</span>
                            </div>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                                animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex items-center gap-3 text-sm font-bold backdrop-blur-sm"
                            >
                                <AlertCircle size={18} />
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="relative min-h-[180px]">
                        <form
                            onSubmit={handleLogin}
                            className="space-y-6"
                        >
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">
                                    User Identification
                                </label>
                                <div className="relative group/input">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-brand-orange transition-colors">
                                        <Mail size={20} />
                                    </div>
                                    <input
                                        type="text"
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                        className="w-full pl-14 pr-5 py-5 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-brand-orange/50 focus:bg-white/10 text-white transition-all text-sm font-medium placeholder:text-gray-600 shadow-inner"
                                        placeholder={`e.g. ${getDemoHint()}`}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">
                                    Password
                                </label>
                                <div className="relative group/input">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-brand-orange transition-colors">
                                        <KeyRound size={20} />
                                    </div>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-14 pr-5 py-5 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-brand-orange/50 focus:bg-white/10 text-white transition-all text-sm font-medium placeholder:text-gray-600 shadow-inner"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-brand-orange to-orange-600 text-white font-black py-5 rounded-2xl shadow-lg hover:shadow-brand-orange/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-70 disabled:grayscale flex justify-center items-center gap-3 border border-white/10"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : <>Initialize Protocol <Send size={18} /></>}
                            </button>
                        </form>
                    </div>

                    <div className="border-t border-white/5 mt-8 pt-6">
                        <button
                            onClick={() => navigate('/roles')}
                            className="w-full flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-brand-orange transition-colors group/back"
                        >
                            <ArrowLeft size={14} className="group-hover/back:-translate-x-1 transition-transform" /> Return to Gateway
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Version Tag */}
            <div className="absolute bottom-8 text-white/10 text-[10px] font-mono tracking-widest">
                SECURE_AUTH_V2
            </div>
        </div>
    );
};

export default Login;
