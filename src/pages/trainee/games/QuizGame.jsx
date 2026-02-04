import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Timer, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const QUESTIONS = [
    {
        id: 1,
        question: "What does React use to increase performance?",
        options: ["Virtual DOM", "Real DOM", "Shadow DOM", "XML"],
        answer: 0
    },
    {
        id: 2,
        question: "Which hook is used for side effects in React?",
        options: ["useState", "useEffect", "useContext", "useReducer"],
        answer: 1
    },
    {
        id: 3,
        question: "What is the output of 2 + '2' in JavaScript?",
        options: ["4", "22", "NaN", "Error"],
        answer: 1
    },
    {
        id: 4,
        question: "Which CSS property is used to change text color?",
        options: ["text-color", "font-color", "color", "background-color"],
        answer: 2
    },
    {
        id: 5,
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "None of the above"],
        answer: 0
    }
];

const QuizGame = () => {
    const navigate = useNavigate();
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [timeLeft, setTimeLeft] = useState(15);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);

    useEffect(() => {
        if (timeLeft > 0 && !showScore && !isAnswered) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && !isAnswered) {
            handleNextQuestion();
        }
    }, [timeLeft, showScore, isAnswered]);

    const handleAnswerClick = (index) => {
        setIsAnswered(true);
        setSelectedOption(index);
        if (index === QUESTIONS[currentQuestion].answer) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        setIsAnswered(false);
        setSelectedOption(null);
        const nextQuestion = currentQuestion + 1;
        if (nextQuestion < QUESTIONS.length) {
            setCurrentQuestion(nextQuestion);
            setTimeLeft(15);
        } else {
            setShowScore(true);
        }
    };

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowScore(false);
        setTimeLeft(15);
        setIsAnswered(false);
        setSelectedOption(null);
    };

    return (
        <div className="max-w-3xl mx-auto">
            <button onClick={() => navigate('/trainee/games')} className="flex items-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white mb-6">
                <ArrowLeft size={20} className="mr-2" /> Back to Games
            </button>

            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl">
                {showScore ? (
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center py-8"
                    >
                        <h2 className="text-3xl font-bold dark:text-white mb-4">Quiz Completed!</h2>
                        <div className="w-32 h-32 rounded-full border-8 border-brand-orange flex items-center justify-center text-4xl font-bold text-gray-800 dark:text-white mx-auto mb-6">
                            {score} / {QUESTIONS.length}
                        </div>
                        <p className="text-gray-500 mb-8">
                            {score === QUESTIONS.length ? 'Perfect Score! 🏆' : 'Great effort! Keep practicing.'}
                        </p>
                        <Button onClick={resetQuiz} icon={RefreshCw}>Try Again</Button>
                    </motion.div>
                ) : (
                    <>
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h2 className="text-xl font-bold dark:text-white">Question {currentQuestion + 1} <span className="text-gray-400 text-sm">/ {QUESTIONS.length}</span></h2>
                            </div>
                            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full text-sm font-bold">
                                <Timer size={16} className={timeLeft < 5 ? 'text-red-500' : 'text-gray-500'} />
                                <span className={timeLeft < 5 ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'}>{timeLeft}s</span>
                            </div>
                        </div>

                        <div className="mb-8 min-h-[100px]">
                            <h3 className="text-xl font-medium dark:text-gray-200">
                                {QUESTIONS[currentQuestion].question}
                            </h3>
                        </div>

                        <div className="space-y-4">
                            {QUESTIONS[currentQuestion].options.map((option, index) => {
                                let buttonClass = "w-full p-4 rounded-xl text-left border-2 transition-all font-medium ";
                                if (isAnswered) {
                                    if (index === QUESTIONS[currentQuestion].answer) buttonClass += "border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400";
                                    else if (index === selectedOption) buttonClass += "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400";
                                    else buttonClass += "border-gray-100 dark:border-gray-700 opacity-50";
                                } else {
                                    buttonClass += "border-gray-100 dark:border-gray-700 hover:border-brand-orange hover:bg-brand-orange/5 dark:text-gray-300";
                                }

                                return (
                                    <button
                                        key={index}
                                        onClick={() => !isAnswered && handleAnswerClick(index)}
                                        disabled={isAnswered}
                                        className={buttonClass}
                                    >
                                        <div className="flex items-center justify-between">
                                            {option}
                                            {isAnswered && index === QUESTIONS[currentQuestion].answer && <CheckCircle size={20} />}
                                            {isAnswered && index === selectedOption && index !== QUESTIONS[currentQuestion].answer && <XCircle size={20} />}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {isAnswered && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-8 flex justify-end"
                            >
                                <Button onClick={handleNextQuestion}>
                                    {currentQuestion === QUESTIONS.length - 1 ? 'Finish Quiz' : 'Next Question'}
                                </Button>
                            </motion.div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default QuizGame;
