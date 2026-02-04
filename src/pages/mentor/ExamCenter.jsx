import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ClipboardList, Plus, Search, MoreVertical, FileText, CheckCircle2, Clock, Trash2, X } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { motion, AnimatePresence } from 'framer-motion';

const ExamCenter = () => {
    const { internalExams, addExam, courses } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        course: courses[0]?.title || '',
        questions: 10,
        status: 'Published'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addExam({
            id: Date.now(),
            ...formData,
            date: new Date().toLocaleDateString()
        });
        setIsModalOpen(false);
        setFormData({ ...formData, title: '' });
    };

    const filteredExams = internalExams.filter(e =>
        e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.course.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <ClipboardList className="text-brand-orange" size={32} />
                        Internal Exam Center
                    </h1>
                    <p className="text-gray-400 mt-1">Design assessments and track student scores</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search exams..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="bg-brand-orange">
                        <Plus size={20} /> Create Exam
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredExams.map((exam) => (
                    <motion.div
                        key={exam.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-8 rounded-[3rem] border border-white/5 relative group h-full flex flex-col"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${exam.status === 'Published' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                                }`}>
                                {exam.status}
                            </span>
                            <button className="text-gray-700 hover:text-white transition-colors">
                                <MoreVertical size={20} />
                            </button>
                        </div>

                        <h3 className="text-xl font-black text-white mb-2 leading-tight">{exam.title}</h3>
                        <p className="text-xs font-bold text-brand-orange uppercase tracking-widest mb-6">{exam.course}</p>

                        <div className="grid grid-cols-2 gap-4 mt-auto">
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Questions</p>
                                <div className="flex items-center gap-2 text-white font-black text-lg">
                                    <FileText size={16} className="text-brand-orange" />
                                    {exam.questions}
                                </div>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Created</p>
                                <div className="flex items-center gap-2 text-white font-black text-sm">
                                    <Clock size={16} className="text-brand-orange" />
                                    {exam.date}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/5 flex gap-3">
                            <Button variant="outline" className="flex-1 text-[10px] uppercase h-12">Edit Questions</Button>
                            <Button className="flex-1 bg-white text-black text-[10px] uppercase h-12 hover:bg-brand-orange hover:text-white">View Stats</Button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/95 backdrop-blur-md" />
                        <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="bg-[#0A0A0B] border border-white/10 rounded-[3rem] w-full max-w-xl relative z-10 p-10 overflow-hidden">
                            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                                <ClipboardList size={200} />
                            </div>
                            <h2 className="text-3xl font-black text-white mb-8">Design New Exam</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <Input label="Exam Title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. AWS Practitioner Mock 1" required />
                                <Select label="Target Course" options={courses.map(c => ({ value: c.title, label: c.title }))} value={formData.course} onChange={e => setFormData({ ...formData, course: e.target.value })} />
                                <div className="grid grid-cols-2 gap-6">
                                    <Input type="number" label="No. of Questions" value={formData.questions} onChange={e => setFormData({ ...formData, questions: e.target.value })} required />
                                    <Select label="Initial Status" options={[{ value: 'Published', label: 'Published' }, { value: 'Draft', label: 'Draft' }]} value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })} />
                                </div>
                                <div className="pt-6 flex gap-4">
                                    <Button onClick={() => setIsModalOpen(false)} type="button" variant="outline" className="flex-1 h-14">Save to Drafts</Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange h-14 shadow-glow shadow-brand-orange/20">Launch Exam</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ExamCenter;
