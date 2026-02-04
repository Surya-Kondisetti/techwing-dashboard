import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Layout, Search, Star, MessageSquare, CheckCircle2, X, Download, Github, Link, Eye } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectReview = () => {
    const { projectReviews, updateReview } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedReview, setSelectedReview] = useState(null);
    const [feedback, setFeedback] = useState('');
    const [score, setScore] = useState(5);

    const filteredReviews = projectReviews.filter(r =>
        r.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.project.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        updateReview(selectedReview.id, {
            status: 'Reviewed',
            score,
            feedback,
            reviewedAt: new Date().toLocaleDateString()
        });
        setSelectedReview(null);
        setFeedback('');
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Star className="text-brand-orange" size={32} />
                        Project Reviews
                    </h1>
                    <p className="text-gray-400 mt-1">Evaluate and provide specialized feedback on trainee projects</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {filteredReviews.map((review) => (
                    <motion.div
                        key={review.id}
                        layout
                        className={`glass-card p-6 rounded-[2rem] border transition-all ${review.status === 'Pending' ? 'border-brand-orange/20 bg-brand-orange/[0.02]' : 'border-white/5'
                            }`}
                    >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                            <div className="flex items-center gap-6">
                                <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center ${review.status === 'Pending' ? 'bg-brand-orange text-white' : 'bg-white/5 text-gray-500'
                                    }`}>
                                    <Layout size={32} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-xl font-bold text-white">{review.project}</h3>
                                        <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest ${review.status === 'Pending' ? 'bg-brand-orange text-white' : 'bg-white/10 text-gray-400'
                                            }`}>
                                            {review.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
                                        <span>BY {review.student}</span>
                                        <span>•</span>
                                        <span>SUBMITTED {review.date}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-colors">
                                    <Github size={18} />
                                </button>
                                <button className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-colors">
                                    <Link size={18} />
                                </button>
                                {review.status === 'Pending' ? (
                                    <Button onClick={() => setSelectedReview(review)} className="bg-brand-orange text-xs px-8 h-12">
                                        Review Submission
                                    </Button>
                                ) : (
                                    <div className="flex items-center gap-4 px-6 h-12 rounded-2xl bg-white/5 border border-white/5">
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={12} className={i < (review.score || 0) ? 'text-brand-orange fill-brand-orange' : 'text-gray-700'} />
                                            ))}
                                        </div>
                                        <button className="text-[10px] font-black text-white uppercase tracking-widest hover:text-brand-orange transition-colors">
                                            View Details
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Review Modal */}
            <AnimatePresence>
                {selectedReview && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setSelectedReview(null)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-[#0A0A0B] border border-white/10 rounded-[3rem] w-full max-w-2xl relative z-10 overflow-hidden"
                        >
                            <div className="p-10 border-b border-white/5 flex justify-between items-center bg-gradient-to-br from-brand-orange/10 to-transparent">
                                <div>
                                    <p className="text-[10px] font-black text-brand-orange uppercase tracking-[0.2em] mb-1">Project Evaluation</p>
                                    <h2 className="text-3xl font-black text-white">{selectedReview.project}</h2>
                                    <p className="text-sm text-gray-500 font-medium">Submited by {selectedReview.student}</p>
                                </div>
                                <button onClick={() => setSelectedReview(null)} className="text-gray-400 hover:text-white p-2">
                                    <X size={28} />
                                </button>
                            </div>
                            <form onSubmit={handleReviewSubmit} className="p-10 space-y-8">
                                <div className="space-y-4">
                                    <label className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Star size={16} className="text-brand-orange" /> Rating / Score
                                    </label>
                                    <div className="flex gap-4">
                                        {[1, 2, 3, 4, 5].map((num) => (
                                            <button
                                                key={num}
                                                type="button"
                                                onClick={() => setScore(num)}
                                                className={`flex-1 py-4 rounded-2xl border transition-all font-black ${score === num ? 'bg-brand-orange border-brand-orange text-white' : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20'
                                                    }`}
                                            >
                                                {num}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <MessageSquare size={16} className="text-brand-orange" /> Detailed Feedback
                                    </label>
                                    <textarea
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange h-40 resize-none font-medium leading-relaxed"
                                        placeholder="Excellent component structure, but consider using React.memo for the data list..."
                                        value={feedback}
                                        onChange={e => setFeedback(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="pt-4 flex gap-4">
                                    <Button onClick={() => setSelectedReview(null)} type="button" variant="outline" className="flex-1 h-14">Save as Draft</Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange h-14 shadow-glow shadow-brand-orange/20">Submit Final Review</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectReview;
