import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand, Scissors, Square, RefreshCw, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const RockPaperScissors = () => {
    const navigate = useNavigate();
    const [score, setScore] = useState({ player: 0, computer: 0 });
    const [gameState, setGameState] = useState('waiting'); // waiting, playing, result
    const [choices, setChoices] = useState({ player: null, computer: null });
    const [result, setResult] = useState('');

    const options = [
        { id: 'rock', icon: Square, label: 'Rock', color: 'bg-red-500' }, // Square as Rock for simplicity
        { id: 'paper', icon: Hand, label: 'Paper', color: 'bg-blue-500' },
        { id: 'scissors', icon: Scissors, label: 'Scissors', color: 'bg-green-500' }
    ];

    const handleChoice = (optionId) => {
        setGameState('playing');

        // Simulate delay for computer thinking
        setTimeout(() => {
            const randomOption = options[Math.floor(Math.random() * options.length)];
            const playerOption = options.find(o => o.id === optionId);

            setChoices({ player: playerOption, computer: randomOption });

            // Determine winner
            if (optionId === randomOption.id) {
                setResult('Draw!');
            } else if (
                (optionId === 'rock' && randomOption.id === 'scissors') ||
                (optionId === 'paper' && randomOption.id === 'rock') ||
                (optionId === 'scissors' && randomOption.id === 'paper')
            ) {
                setResult('You Win!');
                setScore(prev => ({ ...prev, player: prev.player + 1 }));
            } else {
                setResult('Computer Wins!');
                setScore(prev => ({ ...prev, computer: prev.computer + 1 }));
            }

            setGameState('result');
        }, 1000);
    };

    const resetGame = () => {
        setGameState('waiting');
        setChoices({ player: null, computer: null });
        setResult('');
    };

    return (
        <div className="max-w-4xl mx-auto">
            <button onClick={() => navigate('/trainee/games')} className="flex items-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white mb-6">
                <ArrowLeft size={20} className="mr-2" /> Back to Games
            </button>

            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl text-center">
                <h1 className="text-3xl font-bold dark:text-white mb-8">Rock Paper Scissors</h1>

                {/* Scoreboard */}
                <div className="flex justify-center gap-12 mb-12">
                    <div className="text-center">
                        <p className="text-gray-500 text-sm uppercase tracking-wider mb-1">Player</p>
                        <p className="text-4xl font-bold text-brand-orange">{score.player}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-gray-500 text-sm uppercase tracking-wider mb-1">Computer</p>
                        <p className="text-4xl font-bold text-gray-600 dark:text-gray-400">{score.computer}</p>
                    </div>
                </div>

                {/* Game Area */}
                <div className="min-h-[300px] flex flex-col items-center justify-center">
                    <AnimatePresence mode="wait">
                        {gameState === 'waiting' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="grid grid-cols-3 gap-6"
                            >
                                {options.map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => handleChoice(option.id)}
                                        className={`${option.color} hover:opacity-90 active:scale-95 transition-all text-white p-6 rounded-2xl w-32 h-32 flex flex-col items-center justify-center gap-3 shadow-lg`}
                                    >
                                        <option.icon size={40} />
                                        <span className="font-bold">{option.label}</span>
                                    </button>
                                ))}
                            </motion.div>
                        )}

                        {gameState === 'playing' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center gap-8"
                            >
                                <div className="animate-bounce">
                                    <Square size={64} className="text-gray-300" />
                                </div>
                                <span className="text-xl font-bold dark:text-white">VS</span>
                                <div className="animate-bounce animation-delay-500">
                                    <Square size={64} className="text-gray-300" />
                                </div>
                            </motion.div>
                        )}

                        {gameState === 'result' && (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="space-y-8"
                            >
                                <div className="flex items-center justify-center gap-12">
                                    <div className="text-center">
                                        <div className={`${choices.player.color} text-white p-6 rounded-2xl w-32 h-32 flex items-center justify-center shadow-lg mx-auto mb-2`}>
                                            <choices.player.icon size={48} />
                                        </div>
                                        <p className="font-medium dark:text-white">You</p>
                                    </div>

                                    <div className="text-center">
                                        <h2 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-brand-orange to-brand-yellow">
                                            {result}
                                        </h2>
                                    </div>

                                    <div className="text-center">
                                        <div className={`${choices.computer.color} text-white p-6 rounded-2xl w-32 h-32 flex items-center justify-center shadow-lg mx-auto mb-2`}>
                                            <choices.computer.icon size={48} />
                                        </div>
                                        <p className="font-medium dark:text-white">Computer</p>
                                    </div>
                                </div>

                                <Button onClick={resetGame} icon={RefreshCw}>
                                    Play Again
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default RockPaperScissors;
