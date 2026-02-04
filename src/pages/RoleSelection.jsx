import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Shield, Users, GraduationCap, Sparkles, ArrowRight, ChevronRight, Hexagon } from 'lucide-react';

const ROTATION_RANGE = 25;
const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

const TiltCard = ({ role, icon: Icon, color, onClick, subtitle, desc, index }) => {
    const ref = useRef(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const xSpring = useSpring(x);
    const ySpring = useSpring(y);

    const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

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

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.8, type: "spring" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            style={{ transformStyle: "preserve-3d", transform }}
            className="relative h-[28rem] w-full rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent backdrop-blur-xl border-t border-l border-white/20 shadow-2xl cursor-pointer group"
        >
            {/* Holographic Border Gradient */}
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/20 via-transparent to-brand-orange/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ transform: "translateZ(50px)" }} />

            {/* Inner Content Layer */}
            <div className="absolute inset-2 flex flex-col justify-between p-8 rounded-[1.5rem] bg-[#0A0A0B]/80 border border-white/5 overflow-hidden" style={{ transform: "translateZ(20px)" }}>

                {/* Top Section */}
                <div>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-orange group-hover:border-brand-orange/50 transition-all duration-500 shadow-glow`}>
                        <Icon size={32} className="text-white group-hover:text-white transition-colors" />
                    </div>

                    <div className="flex items-center gap-3 mb-2">
                        <Hexagon size={12} className={`text-${color}-500 fill-current animate-pulse`} />
                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] text-${color}-500`}>{subtitle}</span>
                    </div>

                    <h3 className="text-4xl font-black text-white tracking-tighter mb-4 capitalize">{role}</h3>

                    <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-white/10 pl-4">
                        {desc}
                    </p>
                </div>

                {/* Bottom Section */}
                <div className="relative">
                    <div className="flex items-center justify-between group-hover:translate-x-1 transition-transform">
                        <span className="text-xs font-bold text-white uppercase tracking-widest">Initialize Protocol</span>
                        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                            <ChevronRight size={18} />
                        </div>
                    </div>
                    <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-brand-orange/20 blur-[50px] rounded-full group-hover:bg-brand-orange/40 transition-colors duration-500" />
                </div>
            </div>
        </motion.div>
    );
};

const RoleSelection = () => {
    const navigate = useNavigate();

    const handleRoleSelect = (role) => {
        navigate('/login', { state: { role } });
    };

    return (
        <div className="min-h-screen bg-[#020202] perspective-[1000px] overflow-hidden flex flex-col items-center justify-center p-6 relative">
            {/* Architectural Background Lines */}
            <div className="absolute inset-0 opacity-[0.1] pointer-events-none">
                <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white to-transparent" />
                <div className="absolute right-1/4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white to-transparent" />
                <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />
                <div className="absolute bottom-1/3 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />
            </div>

            {/* Ambient Spotlights */}
            <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-brand-orange/10 blur-[120px] rounded-full animate-float pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[20%] w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full animate-float pointer-events-none" />

            {/* Header Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="text-center z-10 mb-20 relative"
            >
                <div className="inline-block mb-6">
                    <div className="flex items-center gap-2 px-4 py-1.5 rounded-none border-x border-brand-orange/50 bg-brand-orange/5 text-brand-orange text-[10px] font-black uppercase tracking-[0.4em]">
                        <Sparkles size={10} /> System Identity
                    </div>
                </div>
                <h1 className="text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 tracking-tighter mb-4">
                    ACCESS GATEWAY
                </h1>
                <p className="text-gray-500 font-mono text-xs md:text-sm tracking-widest uppercase">
                    Select your designation to authenticate session
                </p>
            </motion.div>

            {/* 3D Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-[90rem] relative z-20 px-4 md:px-0">
                <TiltCard
                    index={0}
                    role="admin"
                    subtitle="System Core"
                    desc="Full surveillance and control over platform architecture and user permissions."
                    icon={Shield}
                    color="orange"
                    onClick={() => handleRoleSelect('admin')}
                />
                <TiltCard
                    index={1}
                    role="mentor"
                    subtitle="Guide Node"
                    desc="Monitor trainee progress streams and inject knowledge via mentorship modules."
                    icon={Users}
                    color="blue"
                    onClick={() => handleRoleSelect('mentor')}
                />
                <TiltCard
                    index={2}
                    role="trainee"
                    subtitle="Learning Unit"
                    desc="Initiate skill acquisition protocols and build your professional neural network."
                    icon={GraduationCap}
                    color="green"
                    onClick={() => handleRoleSelect('trainee')}
                />
            </div>

            {/* Footer Status */}
            <div className="fixed bottom-8 left-8 text-[10px] font-mono text-white/30 tracking-widest hidden md:block">
                SYSTEM_STATUS: ONLINE <span className="animate-pulse text-green-500">●</span>
            </div>
            <div className="fixed bottom-8 right-8 text-[10px] font-mono text-white/30 tracking-widest hidden md:block">
                SECURE_CONNECTION_V2
            </div>
        </div>
    );
};

export default RoleSelection;
