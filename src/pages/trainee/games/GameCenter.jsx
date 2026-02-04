import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Brain, Timer, Trophy } from 'lucide-react';

const GameCard = ({ title, description, icon: Icon, color, path, delay }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            whileHover={{ scale: 1.03 }}
            onClick={() => navigate(path)}
            className={`cursor-pointer bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group`}
        >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}-500/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-${color}-500/20 transition-all`}></div>

            <div className={`w-14 h-14 rounded-xl mb-4 flex items-center justify-center bg-${color}-100 dark:bg-${color}-900/30 text-${color}-600 dark:text-${color}-400`}>
                <Icon size={28} />
            </div>

            <h3 className="text-xl font-bold dark:text-white mb-2">{title}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{description}</p>

            <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-gray-400">
                <span>Play Now</span>
                <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">Best Score: -</span>
            </div>
        </motion.div>
    );
};

const GameCenter = () => {
    return (
        <div className="space-y-8">
            <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold dark:text-white">Game Center</h1>
                <p className="text-gray-500 dark:text-gray-400">Take a break, challenge your brain, and earn badges!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <GameCard
                    title="Rock Paper Scissors"
                    description="Classic decision making game against the computer."
                    icon={Zap}
                    color="brand-orange"
                    path="/trainee/games/rps"
                    delay={0.1}
                />
                <GameCard
                    title="Memory Master"
                    description="Test your memory by matching pairs of tech icons."
                    icon={Brain}
                    color="blue"
                    path="/trainee/games/memory"
                    delay={0.2}
                />
                <GameCard
                    title="Tech Quiz Sprint"
                    description="Race against the clock to answer technical questions."
                    icon={Timer}
                    color="green"
                    path="/trainee/games/quiz"
                    delay={0.3}
                />
            </div>

            {/* Leaderboard Teaser */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-yellow-500/20 rounded-full text-yellow-500">
                        <Trophy size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">Weekly Leaderboard</h2>
                        <p className="text-gray-400">Compete with your batchmates for the top spot!</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <div className="w-10 h-10 rounded-full bg-gray-700 border-2 border-gray-600"></div>
                    <div className="w-10 h-10 rounded-full bg-gray-700 border-2 border-gray-600 -ml-4"></div>
                    <div className="w-10 h-10 rounded-full bg-gray-700 border-2 border-gray-600 -ml-4 flex items-center justify-center text-xs font-bold">+12</div>
                </div>
            </div>
        </div>
    );
};

export default GameCenter;
