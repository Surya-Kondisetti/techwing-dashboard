import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, ArrowRight, Book, Code, Trophy } from 'lucide-react';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

const CareerRoadmap = () => {
    const [selectedRole, setSelectedRole] = useState('Java Full Stack');
    const [activeStep, setActiveStep] = useState(2); // Mock progress

    const roleOptions = [
        { value: 'Java Full Stack', label: 'Java Full Stack Developer' },
        { value: 'AWS Architect', label: 'AWS Cloud Architect' },
        { value: 'DevOps Engineer', label: 'DevOps Engineer' },
        { value: 'UI/UX Designer', label: 'UI/UX Designer' }
    ];

    const roadmaps = {
        'Java Full Stack': [
            { id: 1, title: 'HTML & CSS Mastery', days: '1-10', type: 'learn', completed: true },
            { id: 2, title: 'JavaScript Essentials', days: '11-25', type: 'code', completed: true },
            { id: 3, title: 'React.js Fundamentals', days: '26-45', type: 'code', completed: false },
            { id: 4, title: 'Java Core & OOPs', days: '46-60', type: 'learn', completed: false },
            { id: 5, title: 'Spring Boot Microservices', days: '61-80', type: 'project', completed: false },
            { id: 6, title: 'Capstone Project', days: '81-100', type: 'trophy', completed: false },
        ],
        'AWS Architect': [
            { id: 1, title: 'Linux Fundamentals', days: '1-7', type: 'learn', completed: true },
            { id: 2, title: 'AWS Core Services (EC2, S3)', days: '8-20', type: 'code', completed: false },
            { id: 3, title: 'Networking (VPC, Route53)', days: '21-35', type: 'learn', completed: false },
            { id: 4, title: 'Security & IAM', days: '36-45', type: 'learn', completed: false },
            { id: 5, title: 'Serverless Architecture', days: '46-60', type: 'project', completed: false },
        ]
    };

    const currentRoadmap = roadmaps[selectedRole] || roadmaps['Java Full Stack'];

    const getIcon = (type) => {
        switch (type) {
            case 'code': return <Code size={16} />;
            case 'trophy': return <Trophy size={16} />;
            case 'project': return <Book size={16} />;
            default: return <Book size={16} />;
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white">Career Roadmap</h1>
                    <p className="text-gray-500 dark:text-gray-400">Your personalized path to becoming a {selectedRole}</p>
                </div>
                <div className="w-64">
                    <Select
                        options={roleOptions}
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                    />
                </div>
            </div>

            <div className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-4 md:ml-12 space-y-8 py-4">
                {currentRoadmap.map((step, index) => (
                    <motion.div
                        key={step.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 md:pl-12"
                    >
                        {/* Timeline Connector Dot */}
                        <div className={`absolute -left-[9px] top-6 w-4 h-4 rounded-full border-2 bg-white dark:bg-gray-900 transition-colors ${step.completed ? 'border-brand-orange bg-brand-orange' : 'border-gray-300 dark:border-gray-600'
                            }`}></div>

                        <div className={`bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border transition-all ${step.completed ? 'border-brand-orange/50 shadow-brand-orange/10' : 'border-gray-100 dark:border-gray-700'
                            }`}>
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${step.completed ? 'bg-brand-orange/10 text-brand-orange' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'}`}>
                                        {getIcon(step.type)}
                                    </div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Days {step.days}</span>
                                </div>
                                {step.completed ? (
                                    <span className="text-brand-orange flex items-center gap-1 text-sm font-bold"><CheckCircle2 size={16} /> Completed</span>
                                ) : (
                                    <span className="text-gray-400 flex items-center gap-1 text-sm"><Circle size={16} /> Pending</span>
                                )}
                            </div>

                            <h3 className="text-xl font-bold dark:text-white mb-2">{step.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                                Master detailed concepts through video lessons, reading materials, and hands-on practice labs.
                            </p>

                            {!step.completed && index === activeStep && (
                                <Button size="sm">
                                    Start Learning <ArrowRight size={16} className="ml-2" />
                                </Button>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default CareerRoadmap;
