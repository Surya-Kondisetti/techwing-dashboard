import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { BookOpen, Plus, Edit2, Trash2, ChevronRight, ChevronDown, CheckCircle, FileText } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const CurriculumManager = () => {
    const { courses, updateCurriculum } = useData();
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [expandedModules, setExpandedModules] = useState([0]);
    const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
    const [isTopicModalOpen, setIsTopicModalOpen] = useState(false);
    const [activeModuleIdx, setActiveModuleIdx] = useState(null);
    const [newModuleTitle, setNewModuleTitle] = useState('');
    const [newTopicTitle, setNewTopicTitle] = useState('');

    // Sync selected course when data loads
    useEffect(() => {
        if (courses.length > 0 && !selectedCourse) {
            setSelectedCourse(courses[0]);
        }
    }, [courses, selectedCourse]);

    const toggleModule = (idx) => {
        if (expandedModules.includes(idx)) {
            setExpandedModules(expandedModules.filter(i => i !== idx));
        } else {
            setExpandedModules([...expandedModules, idx]);
        }
    };

    const handleAddModule = (e) => {
        e.preventDefault();
        const updatedCurriculum = [...curriculum, { title: newModuleTitle, lessons: [] }];
        updateCurriculum(selectedCourse.id, updatedCurriculum);
        setIsModuleModalOpen(false);
        setNewModuleTitle('');
    };

    const handleAddTopic = (e) => {
        e.preventDefault();
        const updatedCurriculum = [...curriculum];
        updatedCurriculum[activeModuleIdx].lessons.push({ title: newTopicTitle, status: 'pending' });
        updateCurriculum(selectedCourse.id, updatedCurriculum);
        setIsTopicModalOpen(false);
        setNewTopicTitle('');
    };

    const handleDeleteModule = (idx) => {
        const updatedCurriculum = curriculum.filter((_, i) => i !== idx);
        updateCurriculum(selectedCourse.id, updatedCurriculum);
    };

    // Enhanced Mock Curriculum Data (if not present in courses)
    const getDetailedCurriculum = () => {
        if (!selectedCourse) return [];

        const title = selectedCourse.title.toLowerCase();

        if (title.includes('java')) {
            return [
                {
                    title: 'Phase 1: Programming Fundamentals & Web Basics',
                    lessons: [
                        { title: 'Java Environment & JDK Setup', status: 'completed' },
                        { title: 'OOPs Concepts: Inheritance & Polymorphism', status: 'completed' },
                        { title: 'HTML5 Semantic Structure & CSS3 Flexbox', status: 'completed' },
                        { title: 'JavaScript ES6+ Essentials', status: 'in-progress' }
                    ]
                },
                {
                    title: 'Phase 2: React & Modern Frontend',
                    lessons: [
                        { title: 'React Component Lifecycle & Hooks', status: 'pending' },
                        { title: 'State Management with Redux Toolkit', status: 'pending' },
                        { title: 'Advanced Routing & Middleware', status: 'pending' },
                        { title: 'Responsive Design with Tailwind CSS', status: 'pending' }
                    ]
                },
                {
                    title: 'Phase 3: Backend Mastery with Spring Boot',
                    lessons: [
                        { title: 'Rest Controller & Request Handling', status: 'pending' },
                        { title: 'JPA, Hibernate & Database Relations', status: 'pending' },
                        { title: 'Spring Security & JWT Authentication', status: 'pending' },
                        { title: 'Microservices Architecture', status: 'pending' }
                    ]
                },
                {
                    title: 'Phase 4: Database & Deployment',
                    lessons: [
                        { title: 'SQL Optimization & Query Tuning', status: 'pending' },
                        { title: 'Dockerizing Full Stack Applications', status: 'pending' },
                        { title: 'AWS EC2 & S3 Integration', status: 'pending' },
                        { title: 'CI/CD Pipeline with Jenkins/GitHub Actions', status: 'pending' }
                    ]
                }
            ];
        }

        if (title.includes('aws')) {
            return [
                {
                    title: 'Module 1: Cloud Principles & IAM',
                    lessons: [
                        { title: 'Shared Responsibility Model', status: 'completed' },
                        { title: 'IAM Users, Groups & Policies', status: 'completed' },
                        { title: 'AWS Global Infrastructure Overview', status: 'in-progress' }
                    ]
                },
                {
                    title: 'Module 2: Compute & Networking',
                    lessons: [
                        { title: 'EC2 Instance Types & Purchasing Options', status: 'pending' },
                        { title: 'VPC Design, Subnets & Gateways', status: 'pending' },
                        { title: 'Load Balancing & Auto Scaling', status: 'pending' }
                    ]
                },
                {
                    title: 'Module 3: Storage & Databases',
                    lessons: [
                        { title: 'S3 Storage Classes & Lifecycle Policies', status: 'pending' },
                        { title: 'EBS Volumes & Snapshots', status: 'pending' },
                        { title: 'RDS vs Aurora Deployment', status: 'pending' },
                        { title: 'DynamoDB NoSQL Patterns', status: 'pending' }
                    ]
                },
                {
                    title: 'Module 4: Serverless & Automation',
                    lessons: [
                        { title: 'AWS Lambda & Event-driven Apps', status: 'pending' },
                        { title: 'API Gateway & AppSync', status: 'pending' },
                        { title: 'Infrastructure as Code: CloudFormation', status: 'pending' }
                    ]
                }
            ];
        }

        if (title.includes('linux')) {
            return [
                {
                    title: 'Unit 1: OS Installation & Shell Basics',
                    lessons: [
                        { title: 'RHEL 9 Installation & Partitioning', status: 'completed' },
                        { title: 'The Linux Directory Structure (FHS)', status: 'completed' },
                        { title: 'Bash Scripting Fundamentals', status: 'in-progress' }
                    ]
                },
                {
                    title: 'Unit 2: User Management & Security',
                    lessons: [
                        { title: 'User and Group Administration', status: 'pending' },
                        { title: 'Permissions, Access Control Lists (ACLs)', status: 'pending' },
                        { title: 'SELinux Enforcing & Contexts', status: 'pending' }
                    ]
                },
                {
                    title: 'Unit 3: System Administration',
                    lessons: [
                        { title: 'Systemd, Logging & Monitoring', status: 'pending' },
                        { title: 'ChronJobs & Scheduled Tasks', status: 'pending' },
                        { title: 'LVM: Physical & Logical Volumes', status: 'pending' }
                    ]
                },
                {
                    title: 'Unit 4: Networking & Services',
                    lessons: [
                        { title: 'IP Addressing & Static Routing', status: 'pending' },
                        { title: 'SSH Security & Hardening', status: 'pending' },
                        { title: 'HTTPD & NFS Shared Storage', status: 'pending' }
                    ]
                }
            ];
        }

        if (title.includes('genai')) {
            return [
                {
                    title: 'Section 1: Python for Data Science',
                    lessons: [
                        { title: 'NumPy & Pandas for Data Analysis', status: 'completed' },
                        { title: 'Data Cleaning & Visualization', status: 'completed' },
                        { title: 'Mathematical Foundations of ML', status: 'in-progress' }
                    ]
                },
                {
                    title: 'Section 2: LLM Fundamentals',
                    lessons: [
                        { title: 'Architecture of Large Language Models', status: 'pending' },
                        { title: 'Tokenizer, Embedding & Attention Mechanism', status: 'pending' },
                        { title: 'OpenAI & HuggingFace API integration', status: 'pending' }
                    ]
                },
                {
                    title: 'Section 3: Prompt Engineering & RAG',
                    lessons: [
                        { title: 'Advanced Prompting Techniques', status: 'pending' },
                        { title: 'Retrieval Augmented Generation (RAG)', status: 'pending' },
                        { title: 'Vector Databases: Pinecone & ChromaDB', status: 'pending' }
                    ]
                },
                {
                    title: 'Section 4: AI App Deployment',
                    lessons: [
                        { title: 'Building LLM Apps with LangChain', status: 'pending' },
                        { title: 'UI for AI: Streamlit & Gradio', status: 'pending' },
                        { title: 'Monitoring Bias & AI Hallucinations', status: 'pending' }
                    ]
                }
            ];
        }

        return [
            {
                title: 'General Module 1',
                lessons: [
                    { title: 'Introduction', status: 'completed' },
                    { title: 'Overview', status: 'in-progress' }
                ]
            }
        ];
    };

    const curriculum = selectedCourse?.curriculum || getDetailedCurriculum();

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <BookOpen className="text-brand-orange" size={32} />
                        Curriculum Builder
                    </h1>
                    <p className="text-gray-400 mt-1">Design and manage learning paths for your students</p>
                </div>
                <div className="flex gap-4">
                    <Button onClick={() => setIsModuleModalOpen(true)} className="bg-brand-orange hover:bg-brand-orange/90">
                        <Plus size={20} />
                        Add Module
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Course Selection Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                    <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 ml-2">My Courses</h3>
                    {courses.map((course) => (
                        <button
                            key={course.id}
                            onClick={() => setSelectedCourse(course)}
                            className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 ${selectedCourse?.id === course.id
                                ? 'bg-brand-orange/10 border-brand-orange/30 text-white'
                                : 'bg-[#0A0A0B] border-white/5 text-gray-500 hover:border-white/10'
                                }`}
                        >
                            <p className={`text-sm font-bold ${selectedCourse?.id === course.id ? 'text-brand-orange' : ''}`}>{course.title}</p>
                            <p className="text-[10px] mt-1 opacity-50">{course.duration} Program</p>
                        </button>
                    ))}
                </div>

                {/* Curriculum View */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-[#0A0A0B] border border-white/5 rounded-[2.5rem] p-8">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-2xl font-black text-white">{selectedCourse?.title || 'Select a Course'}</h2>
                                <p className="text-sm text-gray-500 font-medium">Manage modules for this batch</p>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Modules</p>
                                    <p className="text-xl font-black text-white">{curriculum?.length || 0}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Total Topics</p>
                                    <p className="text-xl font-black text-brand-orange">
                                        {curriculum.reduce((acc, mod) => acc + (mod.lessons?.length || 0), 0)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {curriculum.map((module, mIdx) => (
                                <div key={mIdx} className="bg-white/5 rounded-[2rem] border border-white/5 overflow-hidden">
                                    <button
                                        onClick={() => toggleModule(mIdx)}
                                        className="w-full p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors"
                                    >
                                        <div className="flex items-center gap-4">
                                            {expandedModules.includes(mIdx) ? <ChevronDown size={20} className="text-brand-orange" /> : <ChevronRight size={20} className="text-gray-500" />}
                                            <h4 className="font-bold text-white uppercase tracking-tight">{module.title}</h4>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                                {(module.lessons || []).length} Topics
                                            </span>
                                            <div className="flex gap-2">
                                                <button className="p-2 text-gray-500 hover:text-white transition-colors"><Edit2 size={14} /></button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleDeleteModule(mIdx); }}
                                                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {expandedModules.includes(mIdx) && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="border-t border-white/5"
                                            >
                                                <div className="p-4 space-y-2">
                                                    {(module.lessons || []).map((lesson, lIdx) => (
                                                        <div key={lIdx} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors group">
                                                            <div className="flex items-center gap-4">
                                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${lesson.status === 'completed' ? 'bg-green-500/10 text-green-500' : 'bg-white/10 text-gray-400'
                                                                    }`}>
                                                                    {lesson.status === 'completed' ? <CheckCircle size={16} /> : <FileText size={16} />}
                                                                </div>
                                                                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{lesson.title}</span>
                                                            </div>
                                                            <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <button className="text-xs font-bold text-gray-500 hover:text-brand-orange uppercase tracking-widest">Edit topic</button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    <button
                                                        onClick={() => { setActiveModuleIdx(mIdx); setIsTopicModalOpen(true); }}
                                                        className="w-full mt-4 p-4 rounded-xl border border-dashed border-white/10 text-gray-500 hover:text-white hover:border-white/20 text-xs font-bold uppercase tracking-widest transition-all"
                                                    >
                                                        + Add Topic
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Module Modal */}
            <AnimatePresence>
                {isModuleModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModuleModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-[#0A0A0B] border border-white/10 rounded-[2rem] w-full max-w-md relative z-10 p-8 shadow-2xl">
                            <h2 className="text-xl font-bold text-white mb-6">New Module</h2>
                            <form onSubmit={handleAddModule} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Phase/Module Title</label>
                                    <input autoFocus value={newModuleTitle} onChange={e => setNewModuleTitle(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange" placeholder="e.g. Advanced Backend Concepts" required />
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <Button onClick={() => setIsModuleModalOpen(false)} type="button" variant="outline" className="flex-1">Cancel</Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange">Create</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Add Topic Modal */}
            <AnimatePresence>
                {isTopicModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsTopicModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-[#0A0A0B] border border-white/10 rounded-[2rem] w-full max-w-md relative z-10 p-8 shadow-2xl">
                            <h2 className="text-xl font-bold text-white mb-6">Add New Topic</h2>
                            <form onSubmit={handleAddTopic} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Topic Name</label>
                                    <input autoFocus value={newTopicTitle} onChange={e => setNewTopicTitle(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange" placeholder="e.g. Docker Containerization" required />
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <Button onClick={() => setIsTopicModalOpen(false)} type="button" variant="outline" className="flex-1">Cancel</Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange">Add Topic</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CurriculumManager;
