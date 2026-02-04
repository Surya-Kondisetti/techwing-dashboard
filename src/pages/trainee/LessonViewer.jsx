import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, CheckCircle, Lock, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';

// Mock lesson data - In a real app this would come from an API/JSON structure based on courseId
const modules = [
    {
        id: 1,
        title: 'Introduction to Java',
        lessons: [
            { id: 'l1', title: 'Setting up JDK', duration: '10:30', completed: true },
            { id: 'l2', title: 'Variables & Data Types', duration: '15:45', completed: true },
            { id: 'l3', title: 'Control Flow', duration: '20:00', completed: false },
        ]
    },
    {
        id: 2,
        title: 'Object Oriented Programming',
        lessons: [
            { id: 'l4', title: 'Classes & Objects', duration: '25:00', completed: false, locked: true },
            { id: 'l5', title: 'Inheritance', duration: '18:20', completed: false, locked: true },
        ]
    }
];

const LessonViewer = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const [activeLesson, setActiveLesson] = useState(modules[0].lessons[2]); // Default active
    const [showQuiz, setShowQuiz] = useState(false);

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-100px)] gap-6">
            {/* Main Content Area (Video/Quiz) */}
            <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h2 className="font-bold dark:text-white">{activeLesson.title}</h2>
                        <p className="text-xs text-gray-500">Module 1: Introduction to Java</p>
                    </div>
                </div>

                <div className="flex-1 bg-black flex items-center justify-center relative group">
                    {/* Mock Video Player */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
                        <div className="w-full h-1 bg-gray-600 rounded-full overflow-hidden mb-4">
                            <div className="w-1/3 h-full bg-brand-orange"></div>
                        </div>
                        <div className="flex justify-between text-white text-sm">
                            <span>06:23 / {activeLesson.duration}</span>
                        </div>
                    </div>
                    <Play size={64} className="text-white fill-current opacity-80 group-hover:scale-110 transition-transform cursor-pointer" />
                </div>

                <div className="p-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold dark:text-white">Lesson Notes</h3>
                        <Button onClick={() => setShowQuiz(true)}>Take Quiz</Button>
                    </div>
                    <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                        In this lesson, we explore the fundamental concepts of Control Flow statements in Java, including if-else conditions, switch-case blocks, and loops (for, while, do-while). Understanding these controls is crucial for building logic in applications.
                    </p>
                </div>
            </div>

            {/* Sidebar - Course Content */}
            <div className="w-full lg:w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold text-lg dark:text-white">Course Content</h3>
                    <div className="mt-2 w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full w-[40%]"></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">40% Completed</p>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {modules.map((module) => (
                        <div key={module.id}>
                            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2 px-2">{module.title}</h4>
                            <div className="space-y-1">
                                {module.lessons.map((lesson) => (
                                    <button
                                        key={lesson.id}
                                        onClick={() => !lesson.locked && setActiveLesson(lesson)}
                                        className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors ${activeLesson.id === lesson.id
                                                ? 'bg-brand-orange/10 text-brand-orange ring-1 ring-brand-orange/50'
                                                : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300'
                                            } ${lesson.locked ? 'opacity-60 cursor-not-allowed' : ''}`}
                                    >
                                        {lesson.completed ? (
                                            <CheckCircle size={18} className="text-green-500 shrink-0" />
                                        ) : lesson.locked ? (
                                            <Lock size={18} className="text-gray-400 shrink-0" />
                                        ) : (
                                            <PlayCircle size={18} className="text-gray-400 shrink-0" />
                                        )}
                                        <span className="text-sm font-medium truncate flex-1">{lesson.title}</span>
                                        <span className="text-xs text-gray-400">{lesson.duration}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quiz Modal */}
            {showQuiz && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full p-8"
                    >
                        <h2 className="text-2xl font-bold dark:text-white mb-6">Quiz: Control Flow</h2>
                        <div className="space-y-4">
                            <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand-orange cursor-pointer transition-colors">
                                1. Which loop is best when the number of iterations is known?
                            </div>
                            <div className="p-4 rounded-xl border border-brand-orange bg-brand-orange/5 cursor-pointer transition-colors">
                                2. for loop
                            </div>
                            <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand-orange cursor-pointer transition-colors">
                                3. while loop
                            </div>
                        </div>
                        <div className="mt-8 flex justify-end gap-3">
                            <Button variant="secondary" onClick={() => setShowQuiz(false)}>Cancel</Button>
                            <Button onClick={() => setShowQuiz(false)}>Submit Answer</Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default LessonViewer;
