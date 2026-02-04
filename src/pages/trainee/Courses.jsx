import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PlayCircle, CheckCircle2, ChevronRight, Lock, BookOpen, Clock, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Courses = () => {
    const { user } = useAuth();
    const [selectedModule, setSelectedModule] = useState(0);
    const [selectedLesson, setSelectedLesson] = useState(0);

    // Mock Curriculum Data (specific to the course)
    const curriculum = [
        {
            title: "Module 1: Foundations",
            lessons: ["Introduction to TechWing", "Setting up Environment", "Core Concepts Overview"],
            completed: true
        },
        {
            title: "Module 2: Deep Dive into UI/UX",
            lessons: ["Design Thinking", "Figma Basics", "Typography & Color Theory", "Prototyping"],
            completed: true
        },
        {
            title: "Module 3: Frontend Mastery",
            lessons: ["Advanced React Patterns", "Hooks & State Management", "Context API & Redux", "Performance Optimization"],
            completed: false
        },
        {
            title: "Module 4: Professional Portfolio",
            lessons: ["Building a Case Study", "Resume Refinement", "Mock Interview Prep"],
            completed: false
        }
    ];

    const currentLessonTitle = curriculum[selectedModule]?.lessons[selectedLesson];

    return (
        <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-120px)] overflow-hidden">
            {/* Main Content Area (Video/Lesson) */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-6 scrollbar-hide">
                <div className="aspect-video bg-gray-900 rounded-3xl overflow-hidden relative shadow-2xl group">
                    <img
                        src={`https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1631&auto=format&fit=crop`}
                        className="w-full h-full object-cover opacity-60"
                        alt="Course Background"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-20 h-20 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-2xl transition-transform"
                        >
                            <PlayCircle size={40} fill="currentColor" />
                        </motion.button>
                    </div>
                    {/* Floating Info Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10">
                        <h2 className="text-xl font-bold text-white mb-1">{currentLessonTitle}</h2>
                        <p className="text-white/60 text-sm">{curriculum[selectedModule]?.title}</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-2xl font-bold dark:text-white">Lesson Resources</h3>
                        <button className="text-brand-orange text-sm font-bold flex items-center gap-1 hover:underline">
                            Download Notebook <ChevronRight size={14} />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg flex items-center justify-center"><BookOpen size={20} /></div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase">Reading</p>
                                <p className="text-sm font-bold dark:text-white">Module Guide.pdf</p>
                            </div>
                        </div>
                        <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg flex items-center justify-center"><Clock size={20} /></div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase">Duration</p>
                                <p className="text-sm font-bold dark:text-white">45 Minutes</p>
                            </div>
                        </div>
                        <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-lg flex items-center justify-center"><Trophy size={20} /></div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase">XP Reward</p>
                                <p className="text-sm font-bold dark:text-white">150 Points</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700">
                        <h4 className="font-bold dark:text-white mb-2">About this lesson</h4>
                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                            In this session, we dive deep into the specific architecture and implementation strategies.
                            We will explore best practices, common pitfalls, and how to scale your applications effectively
                            using the concepts discussed in Module {selectedModule + 1}.
                        </p>
                    </div>
                </div>
            </div>

            {/* Sidebar (Curriculum Drawer) */}
            <div className="w-full lg:w-96 bg-white dark:bg-gray-800 rounded-3xl shadow-xl flex flex-col border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold text-lg dark:text-white mb-4">Course Content</h3>
                    <div className="flex items-center justify-between mb-2 text-sm">
                        <span className="text-gray-400">Total Progress</span>
                        <span className="font-black text-brand-orange">68%</span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-orange w-[68%]" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {curriculum.map((mod, mIdx) => (
                        <div key={mIdx}>
                            <button
                                onClick={() => setSelectedModule(mIdx)}
                                className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between group ${selectedModule === mIdx ? 'bg-brand-orange/10 border border-brand-orange/20' : 'hover:bg-gray-50 dark:hover:bg-gray-900/50 border border-transparent'
                                    }`}
                            >
                                <span className={`font-bold text-sm ${selectedModule === mIdx ? 'text-brand-orange' : 'text-gray-600 dark:text-gray-300'}`}>
                                    {mod.title}
                                </span>
                                {mod.completed ? <CheckCircle2 size={16} className="text-green-500" /> : <ChevronRight size={16} className="text-gray-400" />}
                            </button>

                            <AnimatePresence>
                                {selectedModule === mIdx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pl-4 pt-2 space-y-1">
                                            {mod.lessons.map((lesson, lIdx) => (
                                                <button
                                                    key={lIdx}
                                                    onClick={() => setSelectedLesson(lIdx)}
                                                    className={`w-full text-left p-3 rounded-xl text-xs flex items-center gap-3 transition-colors ${selectedLesson === lIdx ? 'bg-brand-orange text-white' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-900'
                                                        }`}
                                                >
                                                    <PlayCircle size={14} />
                                                    {lesson}
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Courses;
