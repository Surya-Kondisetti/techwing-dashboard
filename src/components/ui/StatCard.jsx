import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, trend, color, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            transition={{ delay, duration: 0.4 }}
            className="glass-card p-6 md:p-7 rounded-[2rem] hover:shadow-soft hover:border-brand-orange/20 transition-all duration-300 relative group overflow-hidden"
        >
            <div className={`absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500`}>
                <Icon size={100} className={`text-${color}-500`} />
            </div>

            <div className="flex justify-between items-start relative z-10">
                <div>
                    <p className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">{title}</p>
                    <h3 className="text-3xl md:text-4xl font-black mt-2 text-gray-900 dark:text-white tracking-tight">{value}</h3>
                </div>
                <div className={`p-3.5 rounded-2xl bg-${color}-50 dark:bg-${color}-500/10 text-${color}-500 dark:text-${color}-400 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                    <Icon size={24} />
                </div>
            </div>
            {trend && (
                <div className="mt-4 flex items-center text-sm relative z-10">
                    <span className={`font-black px-2 py-0.5 rounded-lg ${trend >= 0 ? 'bg-green-100 text-green-600 dark:bg-green-900/30' : 'bg-red-100 text-red-600'} text-xs`}>
                        {trend > 0 ? '+' : ''}{trend}%
                    </span>
                    <span className="text-gray-400 ml-2 font-medium text-xs">vs last month</span>
                </div>
            )}
        </motion.div>
    );
};

export default StatCard;
