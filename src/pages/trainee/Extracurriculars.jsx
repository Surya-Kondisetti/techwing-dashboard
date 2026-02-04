import React, { useState } from 'react';
import { Gift, MessageCircle, Star, Sparkles, Send, CheckCircle } from 'lucide-react';
import Button from '../../components/ui/Button';

const Extracurriculars = () => {
    const [tshirtSize, setTshirtSize] = useState('L');
    const [isFeedbackSent, setIsFeedbackSent] = useState(false);

    const events = [
        { id: 1, title: "Annual Foundation Day", date: "June 20, 2024", location: "Main Campus Hub", spots: "Limited" },
        { id: 2, title: "Tech & Beyond Workshop", date: "July 05, 2024", location: "Virtual Lounge", spots: "Open" }
    ];

    const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

    return (
        <div className="space-y-8 pb-12">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black dark:text-white tracking-tight">Extra <span className="text-brand-orange">Curriculars</span></h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Beyond the screen—events, gear, and growth</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* T-Shirt Section */}
                <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange mb-6">
                        <Gift size={32} />
                    </div>
                    <h3 className="text-xl font-bold dark:text-white mb-2">Claim Your TechGear</h3>
                    <p className="text-xs text-gray-500 mb-8 font-medium">Pick your size for the official TechWing Academy Jersey</p>

                    <div className="flex gap-2 mb-8">
                        {sizes.map(size => (
                            <button
                                key={size}
                                onClick={() => setTshirtSize(size)}
                                className={`w-12 h-12 rounded-xl font-black transition-all ${tshirtSize === size
                                        ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/30 scale-110'
                                        : 'bg-gray-50 dark:bg-gray-900 dark:text-gray-300 text-gray-400 hover:bg-gray-100'
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                    <Button className="w-full !rounded-2xl" variant="secondary" onClick={() => alert('Gear preference saved!')}>Save Preference</Button>
                </div>

                {/* Feedback Section */}
                <div className="lg:col-span-2 bg-brand-orange text-white p-8 rounded-[2.5rem] relative overflow-hidden flex flex-col md:flex-row gap-8">
                    <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                        <Sparkles size={200} />
                    </div>
                    <div className="flex-1 space-y-4">
                        <h3 className="text-2xl font-black">Voice Your Feedback</h3>
                        <p className="text-white/80 text-sm font-medium">Your insights help us shape a better learning experience. What can we improve next?</p>

                        {!isFeedbackSent ? (
                            <div className="space-y-4 pt-4">
                                <textarea
                                    className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-white outline-none placeholder:text-white/40 text-sm resize-none focus:ring-2 focus:ring-white/30"
                                    rows="3"
                                    placeholder="The course structure is great, but I'd love more real-world projects..."
                                ></textarea>
                                <div className="flex items-center gap-2 mb-4">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill={i <= 4 ? "currentColor" : "none"} className="text-white cursor-pointer" />)}
                                </div>
                                <button
                                    onClick={() => setIsFeedbackSent(true)}
                                    className="bg-white text-brand-orange font-black px-8 py-3 rounded-2xl shadow-xl shadow-brand-orange/20 flex items-center gap-2 hover:scale-105 transition-transform"
                                >
                                    Submit Feedback <Send size={18} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-center space-y-2 py-8">
                                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4"><CheckCircle size={32} /></div>
                                <p className="font-black text-xl">Feedback Received!</p>
                                <p className="text-white/60 text-xs">Thank you for being part of our growth.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Events Section */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    {events.map((event) => (
                        <div key={event.id} className="bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-center group">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-gray-50 dark:bg-gray-900 rounded-[1.5rem] flex flex-col items-center justify-center border dark:border-gray-700">
                                    <span className="text-[10px] font-bold text-brand-orange uppercase">{event.date.split(' ')[0]}</span>
                                    <span className="text-lg font-black dark:text-white leading-none">{event.date.split(' ')[1].replace(',', '')}</span>
                                </div>
                                <div>
                                    <h3 className="font-bold dark:text-white group-hover:text-brand-orange transition-colors">{event.title}</h3>
                                    <p className="text-xs text-gray-400 flex items-center gap-1 font-medium"><MessageCircle size={12} /> {event.location} • <span className="text-brand-orange">{event.spots}</span></p>
                                </div>
                            </div>
                            <Button variant="secondary" className="!rounded-xl !px-4 !py-2 !text-xs">RSVP Now</Button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Extracurriculars;
