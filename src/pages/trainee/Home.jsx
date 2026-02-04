import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Clock, Trophy, Award, Gamepad2 } from 'lucide-react';
import { courses } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';
import StatCard from '../../components/ui/StatCard';

// Reusing Banner component logic from Admin Dashboard but tailored
const MotivationBanner = () => {
    return (
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-8 mb-8 shadow-lg shadow-indigo-500/20">
            <div className="relative z-10 max-w-2xl">
                <h2 className="text-3xl font-bold mb-2">Keep Pushing, Future Leader! 🚀</h2>
                <p className="text-indigo-100 text-lg mb-6">"Success is not final, failure is not fatal: it is the courage to continue that counts."</p>
                <button className="bg-white text-indigo-600 px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
                    Continue Learning
                </button>
            </div>
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/10 rounded-full -ml-10 -mb-10 blur-xl"></div>
        </div>
    );
};

const CourseProgressCard = ({ course }) => {
    const navigate = useNavigate();
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col h-full cursor-pointer group"
            onClick={() => navigate(`/trainee/courses/${course.id}`)}
        >
            <div className="relative h-40 rounded-xl overflow-hidden mb-4">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <PlayCircle size={48} className="text-white opacity-0 group-hover:opacity-100 transition-all scale-50 group-hover:scale-100" />
                </div>
            </div>

            <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold px-2 py-1 bg-brand-orange/10 text-brand-orange rounded-md uppercase tracking-wider">{course.type}</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                </div>
                <h3 className="text-lg font-bold dark:text-white mb-1 line-clamp-1">{course.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{course.modules.join(', ')}</p>
            </div>

            <div className="mt-auto">
                <div className="flex justify-between text-xs mb-1 font-medium dark:text-gray-300">
                    <span>Progress</span>
                    <span>35%</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div className="bg-brand-orange h-full rounded-full" style={{ width: '35%' }}></div>
                </div>
            </div>
        </motion.div>
    );
};

const TraineeHome = () => {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            <MotivationBanner />

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard title="My Rank" value="#12" icon={Trophy} color="yellow" delay={0.1} />
                <StatCard title="Skill Score" value="850" icon={Award} color="purple" delay={0.2} />
                <StatCard title="Attendance" value="92%" icon={Clock} color="green" trend={2} delay={0.3} />
                <div
                    onClick={() => navigate('/trainee/games')}
                    className="bg-brand-orange text-white rounded-2xl p-6 shadow-lg shadow-brand-orange/20 flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                >
                    <Gamepad2 size={32} className="mb-2" />
                    <span className="font-bold">Play Games</span>
                </div>
            </div>

            {/* Enrolled Courses */}
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold dark:text-white">My Courses</h2>
                    <button onClick={() => navigate('/trainee/courses')} className="text-brand-orange font-medium hover:underline">View All</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.slice(0, 3).map(course => (
                        <CourseProgressCard key={course.id} course={course} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TraineeHome;
