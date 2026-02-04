import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { ClipboardList, User, Award, MessageSquare, History, Plus, Star } from 'lucide-react';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';

const MockInterviews = () => {
    const { users, mockInterviews, addInterview, isLoading } = useData();
    const { user: mentor } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        traineeId: '',
        type: 'Technical',
        scores: {
            technical: 0,
            hr: 0,
            communication: 0,
            written: 0
        },
        feedback: ''
    });

    const trainees = users.filter(u => u.role === 'trainee');
    const myInterviews = mockInterviews.filter(i => i.mentor === mentor?.name).reverse();

    const traineeOptions = trainees.map(t => ({
        value: t.id,
        label: `${t.name} (${t.id})`
    }));

    const interviewTypes = [
        { value: 'Technical', label: 'Technical' },
        { value: 'HR', label: 'HR' },
        { value: 'MR', label: 'Mock Review' },
        { value: 'Final', label: 'Final Internal' }
    ];

    const handleScoreChange = (category, value) => {
        const val = Math.min(10, Math.max(0, parseInt(value) || 0));
        setFormData(prev => ({
            ...prev,
            scores: { ...prev.scores, [category]: val }
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.traineeId) {
            alert("Please select a trainee");
            return;
        }

        const avgScore = Object.values(formData.scores).reduce((a, b) => a + b, 0) / 4;

        const newInterview = {
            id: `i${Date.now()}`,
            traineeId: formData.traineeId,
            mentor: mentor?.name,
            type: formData.type,
            scores: formData.scores,
            score: avgScore.toFixed(1),
            feedback: formData.feedback,
            date: new Date().toISOString().split('T')[0]
        };

        addInterview(newInterview);
        setIsModalOpen(false);
        setFormData({
            traineeId: '',
            type: 'Technical',
            scores: { technical: 0, hr: 0, communication: 0, written: 0 },
            feedback: ''
        });
    };

    if (isLoading) return <div className="p-8 text-center dark:text-gray-400">Loading Data...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white">Mock Interviews</h1>
                    <p className="text-gray-500 dark:text-gray-400">Conduct and grade trainee mock interviews</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} icon={Plus}>New Interview</Button>
            </div>

            {/* History Section */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex items-center gap-2">
                    <History size={18} className="text-gray-500" />
                    <h2 className="font-bold dark:text-white">Recent Interviews Conducted</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Trainee</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Score</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {myInterviews.map((interview) => {
                                const trainee = users.find(u => u.id === interview.traineeId);
                                return (
                                    <tr key={interview.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img src={trainee?.avatar} className="w-8 h-8 rounded-full" alt="" />
                                                <span className="font-medium dark:text-white">{trainee?.name || 'Unknown'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{interview.type}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{interview.date}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1 text-brand-orange font-bold">
                                                <Star size={14} fill="currentColor" />
                                                <span>{interview.score}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${parseFloat(interview.score) >= 7 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                    parseFloat(interview.score) >= 5 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                }`}>
                                                {parseFloat(interview.score) >= 7 ? 'Cleared' : parseFloat(interview.score) >= 5 ? 'Needs Work' : 'Retake'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                            {myInterviews.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">No interviews conducted yet</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* New Interview Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Conduct Mock Interview"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select
                            label="Select Trainee"
                            options={traineeOptions}
                            value={formData.traineeId}
                            onChange={(e) => setFormData({ ...formData, traineeId: e.target.value })}
                            required
                        />
                        <Select
                            label="Interview Type"
                            options={interviewTypes}
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
                        <div>
                            <Input
                                label="Technical (0-10)"
                                type="number"
                                min="0" max="10"
                                value={formData.scores.technical}
                                onChange={(e) => handleScoreChange('technical', e.target.value)}
                            />
                        </div>
                        <div>
                            <Input
                                label="HR (0-10)"
                                type="number"
                                min="0" max="10"
                                value={formData.scores.hr}
                                onChange={(e) => handleScoreChange('hr', e.target.value)}
                            />
                        </div>
                        <div>
                            <Input
                                label="Communication (0-10)"
                                type="number"
                                min="0" max="10"
                                value={formData.scores.communication}
                                onChange={(e) => handleScoreChange('communication', e.target.value)}
                            />
                        </div>
                        <div>
                            <Input
                                label="Written (0-10)"
                                type="number"
                                min="0" max="10"
                                value={formData.scores.written}
                                onChange={(e) => handleScoreChange('written', e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Feedback & Recommendations</label>
                        <textarea
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none transition-all h-24 resize-none"
                            placeholder="Trainee needs to focus more on React Hooks and state management..."
                            value={formData.feedback}
                            onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
                            required
                        ></textarea>
                    </div>

                    <div className="flex gap-3">
                        <Button type="button" variant="secondary" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit" className="flex-1">Submit Result</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default MockInterviews;
