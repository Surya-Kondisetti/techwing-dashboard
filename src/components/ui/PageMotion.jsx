import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PageMotion = ({ children, className = '' }) => {
    const reduce = useReducedMotion();

    return (
        <motion.div
            className={`w-full ${className}`}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? false : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    );
};

export default PageMotion;
