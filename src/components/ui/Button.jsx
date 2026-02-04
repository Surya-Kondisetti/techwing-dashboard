import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', icon: Icon, ...props }) => {
    const shouldReduceMotion = useReducedMotion();

    const baseStyles = "px-6 py-3 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm uppercase tracking-widest";

    const variants = {
        primary: "bg-brand-orange text-white shadow-xl shadow-brand-orange/20 border border-brand-orange",
        secondary: "bg-white/10 backdrop-blur-md dark:bg-white/5 text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/10",
        outline: "border-2 border-brand-orange text-brand-orange hover:bg-brand-orange/5",
        ghost: "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800",
        danger: "bg-red-500 text-white hover:bg-red-600 shadow-xl shadow-red-500/20"
    };

    return (
        <motion.button
            whileHover={shouldReduceMotion ? {} : { scale: 1.03, y: -2 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            transition={shouldReduceMotion ? {} : { type: 'spring', stiffness: 500, damping: 28 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {Icon && (
                <span className="-ml-1 mr-1 flex items-center">
                    <Icon size={16} />
                </span>
            )}
            {children}
        </motion.button>
    );
};

export default Button;
