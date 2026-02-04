import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
    const reduce = useReducedMotion();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reduce ? false : { opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.2 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100]"
                    />

                    {/* Modal Content */}
                    <div className="fixed inset-0 flex items-center justify-center z-[101] p-6 pointer-events-none">
                        <motion.div
                            initial={reduce ? false : { scale: 0.98, opacity: 0, y: 10 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={reduce ? false : { scale: 0.98, opacity: 0, y: 10 }}
                            transition={{ type: "spring", stiffness: reduce ? 999 : 300, damping: 30 }}
                            className="bg-white dark:bg-gray-800 rounded-[3rem] shadow-2xl w-full max-w-2xl overflow-hidden pointer-events-auto border border-white/20 dark:border-white/10"
                        >
                            <div className="flex justify-between items-center p-8 border-b border-gray-100 dark:border-white/5">
                                <h3 className="text-2xl font-black dark:text-white tracking-tight">{title}</h3>
                                <button
                                    onClick={onClose}
                                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-white/5 rounded-2xl transition-all text-gray-400 hover:text-brand-orange"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-8 overflow-y-auto max-h-[75vh] scrollbar-hide">
                                {children}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Modal;
