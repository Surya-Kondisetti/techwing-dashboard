import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Search, Filter, TrendingUp, AlertCircle, Eye, Star, Calendar } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';

const TraineeProgress = () => {
    const { users, mockInterviews, isLoading } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTrainee, setSelectedTrainee] = useState(null);

    if (isLoading) return <div className="p-8 text-center dark:text-gray-400">Loading Batch Progress...</div>;

    const trainees = users.filter(u => u.role === 'trainee');
    const filteredTrainees = trainees.filter(t =>
        (t.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (t.id || "").toLowerCase().includes(searchQuery?.toLowerCase() || searchTerm.toLowerCase())
    );

    const getTraineeInterviews = (id) => mockInterviews.filter(i => i.traineeId === id);

    const getAvgScore = (id) => {
        const interviews = getTraineeInterviews(id);
        if (interviews.length === 0) return 'N/A';
        const avg = interviews.reduce((acc, curr) => acc + parseFloat(curr.score), 0) / interviews.length;
        return avg.toFixed(1);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white">Batch Progress</h1>
                    <p className="text-gray-500 dark:text-gray-400">Monitor trainee performance and attendance trends</p>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name or ID..."
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Trainee Cards */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredTrainees.map((trainee) => (
                        <div key={trainee.id} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all group">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center relative overflow-hidden">
                                        <img src={trainee.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${trainee.id}`} className="w-full h-full object-cover" alt="" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold dark:text-white group-hover:text-brand-orange transition-colors">{trainee.name}</h3>
                                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{trainee.id}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedTrainee(trainee)}
                                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-500"
                                >
                                    <Eye size={18} />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <span className="text-sm text-gray-400">Progress</span>
                                    <span className="text-sm font-bold dark:text-white">{trainee.progress || 0}%</span>
                                </div>
                                <div className="h-2 bg-gray-100 dark:bg-gray-900 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-brand-orange rounded-full"
                                        style={{ width: `${trainee.progress || 0}%` }}
                                    ></div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 pt-2">
                                    <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-2xl">
                                        <div className="flex items-center gap-2 text-blue-600 mb-1">
                                            <Calendar size={14} />
                                            <span className="text-[10px] font-bold uppercase tracking-wider">Attendance</span>
                                        </div>
                                        <p className="text-xl font-black dark:text-white">{trainee.attendance || 0}%</p>
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-2xl">
                                        <div className="flex items-center gap-2 text-brand-orange mb-1">
                                            <Star size={14} />
                                            <span className="text-[10px] font-bold uppercase tracking-wider">Avg Score</span>
                                        </div>
                                        <p className="text-xl font-black dark:text-white">{getAvgScore(trainee.id)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredTrainees.length === 0 && (
                        <div className="col-span-full py-12 text-center text-gray-500">No trainees found matching your criteria</div>
                    )}
                </div>
            </div>

            {/* Trainee Detail Modal */}
            <Modal
                isOpen={!!selectedTrainee}
                onClose={() => setSelectedTrainee(null)}
                title="Trainee Detailed Progress"
            >
                {selectedTrainee && (
                    <div className="space-y-8">
                        <div className="flex items-center gap-6">
                            <img src={selectedTrainee.avatar} className="w-20 h-20 rounded-3xl" alt="" />
                            <div>
                                <h2 className="text-2xl font-bold dark:text-white">{selectedTrainee.name}</h2>
                                <p className="text-brand-orange font-medium">{selectedTrainee.enrolledCourse}</p>
                                <div className="flex gap-4 mt-2">
                                    <div className="flex items-center gap-1 text-xs text-gray-500"><Calendar size={14} /> Member since 2024</div>
                                    <div className="flex items-center gap-1 text-xs text-green-600 font-bold tracking-tighter uppercase"><TrendingUp size={14} /> Consistent</div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <h3 className="font-bold border-b pb-2 dark:text-white dark:border-gray-700">Interview History</h3>
                                <div className="space-y-3">
                                    {getTraineeInterviews(selectedTrainee.id).length > 0 ? (
                                        getTraineeInterviews(selectedTrainee.id).map((int, i) => (
                                            <div key={i} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className="text-sm font-bold dark:text-white">{int.type} Interview</span>
                                                    <span className="text-xs text-gray-400">{int.date}</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-brand-orange font-black text-lg mb-2">
                                                    <Star size={16} fill="currentColor" /> {int.score} <span className="text-xs text-gray-400 font-normal">/10</span>
                                                </div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 italic">"{int.feedback}"</p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-sm text-gray-500 text-center py-4">No interviews recorded yet</p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-brand-orange/5 p-6 rounded-[2rem] border border-brand-orange/10">
                                    <h3 className="text-sm font-bold text-brand-orange uppercase tracking-widest mb-4">Strength Analysis</h3>
                                    <div className="space-y-4">
                                        <div className="flex justify-between text-xs font-bold text-gray-500"><span>Technical</span><span>80%</span></div>
                                        <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"><div className="h-full bg-blue-500 w-[80%]"></div></div>

                                        <div className="flex justify-between text-xs font-bold text-gray-500"><span>Communication</span><span>92%</span></div>
                                        <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"><div className="h-full bg-green-500 w-[92%]"></div></div>

                                        <div className="flex justify-between text-xs font-bold text-gray-500"><span>HR Maturity</span><span>75%</span></div>
                                        <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"><div className="h-full bg-pink-500 w-[75%]"></div></div>
                                    </div>
                                </div>
                                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl flex gap-3 border border-yellow-100 dark:border-yellow-900/30">
                                    <AlertCircle className="text-yellow-600 shrink-0" size={20} />
                                    <p className="text-xs text-yellow-700 dark:text-yellow-500">Mentor's Note: Recommend concentrating on Advanced React Hooks and State Management before the final assessment.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button className="flex-1" icon={Star}>Assign Task</Button>
                            <Button variant="secondary" className="flex-1" icon={Eye}>Full Portfolio</Button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default TraineeProgress;
