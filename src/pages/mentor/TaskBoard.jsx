import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ListTodo, Plus, Clock, CheckCircle2, AlertCircle, X, Search, Filter, User } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { motion, AnimatePresence } from 'framer-motion';

const TaskBoard = () => {
    const { users, tasks, addTask, updateTaskStatus } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        assignee: '',
        priority: 'Medium',
        deadline: '',
        description: ''
    });

    const trainees = users.filter(u => u.role === 'trainee');
    const traineeOptions = trainees.map(t => ({ value: t.name, label: t.name }));

    const handleSubmit = (e) => {
        e.preventDefault();
        addTask({
            id: Date.now(),
            status: 'Todo',
            createdAt: new Date().toISOString(),
            ...formData
        });
        setIsModalOpen(false);
        setFormData({ title: '', assignee: '', priority: 'Medium', deadline: '', description: '' });
    };

    const getPriorityStyle = (priority) => {
        switch (priority) {
            case 'High': return 'bg-red-500/10 text-red-500 border-red-500/20';
            case 'Medium': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
            default: return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
        }
    };

    const StatusColumn = ({ title, status, icon: Icon, color }) => {
        const columnTasks = (tasks || []).filter(t => t.status === status && (
            (t.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
            (t.assignee || "").toLowerCase().includes(searchQuery.toLowerCase())
        ));

        return (
            <div className="flex-1 min-w-[300px] space-y-4">
                <div className="flex items-center justify-between px-4 mb-6">
                    <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full bg-${color}-500`} />
                        <h3 className="text-sm font-black text-white uppercase tracking-widest">{title}</h3>
                        <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] font-bold text-gray-500">{columnTasks.length}</span>
                    </div>
                </div>

                <div className="space-y-4">
                    {columnTasks.map((task) => (
                        <motion.div
                            key={task.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-[#0A0A0B] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider border ${getPriorityStyle(task.priority)}`}>
                                    {task.priority} Priority
                                </span>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {status !== 'Completed' && (
                                        <button
                                            onClick={() => updateTaskStatus(task.id, status === 'Todo' ? 'In Progress' : 'Completed')}
                                            className="p-1.5 bg-white/5 hover:bg-brand-orange/10 hover:text-brand-orange rounded-lg transition-all"
                                        >
                                            <CheckCircle2 size={14} />
                                        </button>
                                    )}
                                </div>
                            </div>
                            <h4 className="font-bold text-white mb-2 group-hover:text-brand-orange transition-colors">{task.title}</h4>
                            <p className="text-xs text-gray-500 line-clamp-2 mb-4">{task.description}</p>

                            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange text-[10px] font-bold">
                                        {(task.assignee || "?").charAt(0)}
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-400 capitalize">{task.assignee}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-red-400/50">
                                    <Clock size={12} />
                                    <span className="text-[10px] font-bold">{new Date(task.deadline).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    {columnTasks.length === 0 && (
                        <div className="py-12 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-gray-600">
                            <Icon size={32} className="opacity-20 mb-2" />
                            <p className="text-[10px] font-bold uppercase tracking-widest">No tasks</p>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-8 h-full flex flex-col">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <ListTodo className="text-brand-orange" size={32} />
                        Task Management
                    </h1>
                    <p className="text-gray-400 mt-1">Assign and monitor technical tasks for your batch</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="bg-brand-orange hover:bg-brand-orange/90">
                        <Plus size={20} />
                        Create Task
                    </Button>
                </div>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 flex gap-8 overflow-x-auto pb-8 scrollbar-hide">
                <StatusColumn title="To Do" status="Todo" icon={ListTodo} color="gray" />
                <StatusColumn title="In Progress" status="In Progress" icon={Clock} color="orange" />
                <StatusColumn title="Completed" status="Completed" icon={CheckCircle2} color="green" />
            </div>

            {/* Create Task Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-[#0A0A0B] border border-white/10 rounded-[2.5rem] w-full max-w-lg relative z-10 overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 border-b border-white/5 flex justify-between items-center">
                                <h2 className="text-2xl font-bold text-white">Assign New Task</h2>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <Input
                                    label="Task Title"
                                    placeholder="e.g. Implement React Router"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />

                                <div className="grid grid-cols-2 gap-4">
                                    <Select
                                        label="Assignee"
                                        options={traineeOptions}
                                        value={formData.assignee}
                                        onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                                        required
                                    />
                                    <Select
                                        label="Priority"
                                        options={[
                                            { value: 'High', label: 'High' },
                                            { value: 'Medium', label: 'Medium' },
                                            { value: 'Low', label: 'Low' }
                                        ]}
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                    />
                                </div>

                                <Input
                                    label="Deadline"
                                    type="date"
                                    value={formData.deadline}
                                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                                    required
                                />

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 ml-1">Description</label>
                                    <textarea
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all h-32 resize-none"
                                        placeholder="Detailed instructions..."
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="pt-4 flex gap-4">
                                    <Button onClick={() => setIsModalOpen(false)} type="button" variant="outline" className="flex-1">
                                        Cancel
                                    </Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange hover:bg-brand-orange/90">
                                        Create Task
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TaskBoard;
