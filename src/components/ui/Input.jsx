import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Input = ({ label, error, className = '', ...props }) => {
    const [focused, setFocused] = useState(false);
    const reduce = useReducedMotion();

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    {label}
                </label>
            )}
            <motion.input
                onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
                onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
                animate={reduce ? {} : { y: focused ? -2 : 0, boxShadow: focused ? '0 10px 30px rgba(249,115,22,0.06)' : 'none' }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className={`
          w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-gray-900 
          focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all
          ${error
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white'
                    }
          ${className}
        `}
                {...props}
            />
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
};

export default Input;
