import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, ArrowLeft, Timer, Hash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

// Mock Icons using simple text or emojis for standard lucide icons mapped
const CARDS = [
    { id: 1, content: '⚛️', name: 'React' },
    { id: 2, content: '🐍', name: 'Python' },
    { id: 3, content: '☕', name: 'Java' },
    { id: 4, content: '🐘', name: 'PHP' },
    { id: 5, content: '🔷', name: 'TS' },
    { id: 6, content: '🚀', name: 'Astro' },
];

const MemoryGame = () => {
    const navigate = useNavigate();
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [solved, setSolved] = useState([]);
    const [moves, setMoves] = useState(0);
    const [won, setWon] = useState(false);

    const initializeGame = () => {
        // Create pairs
        const deck = [...CARDS, ...CARDS]
            .sort(() => Math.random() - 0.5)
            .map((card, index) => ({ ...card, uid: index }));

        setCards(deck);
        setFlipped([]);
        setSolved([]);
        setMoves(0);
        setWon(false);
    };

    useEffect(() => {
        initializeGame();
    }, []);

    const handleCardClick = (id) => {
        if (flipped.length === 2 || solved.includes(id) || flipped.includes(id)) return;

        const newFlipped = [...flipped, id];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(moves + 1);
            const card1 = cards.find(c => c.uid === newFlipped[0]);
            const card2 = cards.find(c => c.uid === newFlipped[1]);

            if (card1.id === card2.id) {
                setSolved([...solved, ...newFlipped]);
                setFlipped([]);
            } else {
                setTimeout(() => setFlipped([]), 1000);
            }
        }
    };

    useEffect(() => {
        if (cards.length > 0 && solved.length === cards.length) {
            setWon(true);
        }
    }, [solved, cards]);

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <button onClick={() => navigate('/trainee/games')} className="flex items-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
                    <ArrowLeft size={20} className="mr-2" /> Back
                </button>
                <div className="flex gap-6">
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-sm">
                        <Hash size={18} /> <span className="font-bold">{moves} Moves</span>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl text-center">
                <h1 className="text-3xl font-bold dark:text-white mb-8">Memory Master</h1>

                {won ? (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="py-12"
                    >
                        <div className="text-6xl mb-4">🎉</div>
                        <h2 className="text-3xl font-bold dark:text-white mb-2">You Won!</h2>
                        <p className="text-gray-500 mb-8">You completed the game in {moves} moves.</p>
                        <Button onClick={initializeGame} icon={RefreshCw}>Play Again</Button>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-4 max-w-lg mx-auto">
                        {cards.map((card) => {
                            const isFlipped = flipped.includes(card.uid) || solved.includes(card.uid);
                            return (
                                <div
                                    key={card.uid}
                                    onClick={() => handleCardClick(card.uid)}
                                    className="aspect-square relative cursor-pointer perspective-1000 group"
                                >
                                    <motion.div
                                        className="w-full h-full relative preserve-3d transition-transform duration-500"
                                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                                    >
                                        {/* Front (Hidden) */}
                                        <div className="absolute w-full h-full bg-gradient-to-br from-brand-orange to-brand-yellow rounded-xl backface-hidden flex items-center justify-center shadow-md group-hover:shadow-lg">
                                            <span className="text-white font-bold text-2xl">?</span>
                                        </div>

                                        {/* Back (Revealed) */}
                                        <div
                                            className="absolute w-full h-full bg-white dark:bg-gray-700 border-2 border-brand-orange rounded-xl backface-hidden flex items-center justify-center shadow-md rotate-y-180"
                                            style={{ transform: 'rotateY(180deg)' }} // Tailwind helper usually needed, hardcoded style for safety
                                        >
                                            <span className="text-4xl">{card.content}</span>
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MemoryGame;
