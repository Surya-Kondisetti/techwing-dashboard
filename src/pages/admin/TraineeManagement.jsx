import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Search, Plus, MoreHorizontal, Mail, ShieldAlert } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

const TraineeManagement = () => {
    const { users, addUser, updateUser, addAuditLog, courses, isLoading } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCourse, setFilterCourse] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // New Trainee Form State
    const [newTrainee, setNewTrainee] = useState({
        name: '',
        email: '',
        phone: '',
        course: ''
    });

    const courseOptions = [
        { value: '', label: 'Select a Course' },
        ...courses.map(c => ({ value: c.title, label: c.title }))
    ];

    const handleAddTrainee = (e) => {
        e.preventDefault();
        const trainee = {
            id: `t${Date.now()}`,
            role: 'trainee',
            avatar: `https://ui-avatars.com/api/?name=${newTrainee.name.replace(' ', '+')}`,
            progress: 0,
            attendance: 0,
            enrolledCourse: newTrainee.course,
            joinedDate: new Date().toISOString(),
            ...newTrainee
        };

        addUser(trainee);
        setIsModalOpen(false);
        setNewTrainee({ name: '', email: '', phone: '', course: '' });
    };

    const toggleAccountStatus = (id, currentStatus, name) => {
        const newStatus = currentStatus === 'Inactive' ? 'Active' : 'Inactive';
        updateUser(id, { status: newStatus });
        addAuditLog({
            action: 'Trainee Status Changed',
            user: 'Admin',
            details: `${name} marked as ${newStatus}`
        });
    };

    if (isLoading) return <div>Loading...</div>;

    // Filter only trainees from global user list
    const trainees = users.filter(u => u.role === 'trainee');

    const filteredTrainees = trainees.filter(t => {
        const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            t.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCourse = filterCourse === 'All' || t.enrolledCourse === filterCourse;
        return matchesSearch && matchesCourse;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white">Trainee Management</h1>
                    <p className="text-gray-500 dark:text-gray-400">Manage student enrollments and progress</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus size={20} />
                    Add Trainee
                </Button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search details..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none"
                    />
                </div>
                <div className="md:w-64">
                    <Select
                        options={[{ value: 'All', label: 'All Courses' }, ...courseOptions.slice(1)]}
                        value={filterCourse}
                        onChange={(e) => setFilterCourse(e.target.value)}
                        className="!py-2"
                    />
                </div>
            </div>

            {/* Trainees Table */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Trainee</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Course</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Progress</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Attendance</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {filteredTrainees.map((trainee) => (
                                <tr key={trainee.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={trainee.avatar} alt="" className="w-10 h-10 rounded-full" />
                                            <div>
                                                <h4 className="font-medium dark:text-white">{trainee.name}</h4>
                                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                                    <span className="flex items-center gap-1"><Mail size={12} /> {trainee.email}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                            {trainee.enrolledCourse}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="w-full max-w-[120px]">
                                            <div className="flex justify-between text-xs mb-1 dark:text-gray-400">
                                                <span>{trainee.progress || 0}%</span>
                                            </div>
                                            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                                                <div
                                                    className="bg-brand-orange h-full rounded-full"
                                                    style={{ width: `${trainee.progress || 0}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={`font-medium ${trainee.attendance >= 85 ? 'text-green-500' : 'text-amber-500'}`}>
                                            {trainee.attendance || 0}%
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                                        <button
                                            onClick={() => toggleAccountStatus(trainee.id, trainee.status, trainee.name)}
                                            className={`p-2 rounded-lg transition-colors ${trainee.status === 'Inactive' ? 'text-green-500 hover:bg-green-50' : 'text-red-400 hover:bg-red-50'
                                                }`}
                                            title={trainee.status === 'Inactive' ? 'Activate' : 'Deactivate'}
                                        >
                                            <ShieldAlert size={18} />
                                        </button>
                                        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-2">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredTrainees.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        No trainees found matching your filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Trainee Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Enrol New Trainee"
            >
                <form onSubmit={handleAddTrainee} className="space-y-4">
                    <Input
                        label="Full Name"
                        placeholder="John Doe"
                        value={newTrainee.name}
                        onChange={e => setNewTrainee({ ...newTrainee, name: e.target.value })}
                        required
                    />
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="john@example.com"
                        value={newTrainee.email}
                        onChange={e => setNewTrainee({ ...newTrainee, email: e.target.value })}
                        required
                    />
                    <Input
                        label="Phone Number"
                        placeholder="+1 234 567 890"
                        value={newTrainee.phone}
                        onChange={e => setNewTrainee({ ...newTrainee, phone: e.target.value })}
                    />
                    <Select
                        label="Assign Course"
                        options={courseOptions}
                        value={newTrainee.course}
                        onChange={e => setNewTrainee({ ...newTrainee, course: e.target.value })}
                        required
                    />
                    <div className="pt-4 flex gap-3">
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">Cancel</Button>
                        <Button type="submit" className="flex-1">Confirm Enrolment</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default TraineeManagement;
