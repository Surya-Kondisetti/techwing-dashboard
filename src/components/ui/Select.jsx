import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Select = ({ label, options, error, className = '', ...props }) => {
    const [focused, setFocused] = useState(false);
    const reduce = useReducedMotion();

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    {label}
                </label>
            )}
            <div className="relative">
                <select
                    onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
                    onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
                    className={`
            w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-gray-900 appearance-none
            focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all
            ${error
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white'
                        }
            ${className}
          `}
                    {...props}
                >
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <motion.div animate={reduce ? {} : { rotate: focused ? 180 : 0 }} transition={{ duration: 0.25 }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </motion.div>
                </div>
            </div>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
};

export default Select;
