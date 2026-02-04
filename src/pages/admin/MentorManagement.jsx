import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Mail, Briefcase, Star, UserCheck, Plus, ShieldAlert, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';

const MentorManagement = () => {
    const { users, updateUser, addUser, addAuditLog, isLoading } = useData();
    const [selectedMentor, setSelectedMentor] = useState(null);
    const [taskModalOpen, setTaskModalOpen] = useState(false);
    const [addMentorModalOpen, setAddMentorModalOpen] = useState(false);
    const [taskDetails, setTaskDetails] = useState('');

    // New Mentor State
    const [newMentor, setNewMentor] = useState({
        name: '',
        email: '',
        specialization: ''
    });

    const mentors = users.filter(u => u.role === 'mentor');

    const toggleAvailability = (id, currentStatus) => {
        updateUser(id, { availability: currentStatus === 'Free' ? 'Busy' : 'Free' });
    };

    const toggleAccountStatus = (id, currentStatus, name) => {
        const newStatus = currentStatus === 'Inactive' ? 'Active' : 'Inactive';
        updateUser(id, { status: newStatus });
        addAuditLog({
            action: 'Account Status Changed',
            user: 'Admin',
            details: `${name} marked as ${newStatus}`
        });
    };

    const handleAssignTask = (e) => {
        e.preventDefault();
        alert(`Task "${taskDetails}" assigned to ${selectedMentor.name}`);
        setTaskModalOpen(false);
        setTaskDetails('');
        setSelectedMentor(null);
    };

    const handleAddMentor = (e) => {
        e.preventDefault();
        const mentor = {
            id: `m${Date.now()}`,
            role: 'mentor',
            avatar: `https://ui-avatars.com/api/?name=${newMentor.name.replace(' ', '+')}&background=FFD400&color=000`,
            availability: 'Free',
            rating: 5.0,
            assignedCourses: [],
            ...newMentor
        };
        addUser(mentor);
        setAddMentorModalOpen(false);
        setNewMentor({ name: '', email: '', specialization: '' });
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold dark:text-white">Mentor Management</h1>
                <p className="text-gray-500 dark:text-gray-400">Oversee mentor availability and assign tasks</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mentors.map((mentor) => (
                    <div key={mentor.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center relative overflow-hidden group">
                        {/* Status Indicator */}
                        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${mentor.availability === 'Free'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                            }`}>
                            {mentor.availability}
                        </div>

                        <img src={mentor.avatar} alt={mentor.name} className="w-24 h-24 rounded-full mb-4 border-4 border-brand-light dark:border-gray-700" />

                        <h3 className="text-xl font-bold dark:text-white mb-1">{mentor.name}</h3>
                        <p className="text-brand-orange text-sm font-medium mb-4">{mentor.specialization || 'General Mentor'}</p>

                        <div className="w-full flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-6 px-4">
                            <div className="flex flex-col items-center">
                                <Star size={18} className="text-yellow-400 mb-1" />
                                <span>{mentor.rating} Rating</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <Briefcase size={18} className="text-blue-400 mb-1" />
                                <span>{mentor.assignedCourses ? mentor.assignedCourses.length : 0} Courses</span>
                            </div>
                        </div>

                        <div className="flex gap-2 w-full mt-auto">
                            <button
                                onClick={() => toggleAvailability(mentor.id, mentor.availability)}
                                className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${mentor.availability === 'Free'
                                    ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                    : 'bg-green-50 text-green-600 hover:bg-green-100'
                                    }`}
                            >
                                Set {mentor.availability === 'Free' ? 'Busy' : 'Free'}
                            </button>
                            <Button
                                variant="primary"
                                className="flex-1 !py-2 text-sm"
                                onClick={() => {
                                    setSelectedMentor(mentor);
                                    setTaskModalOpen(true);
                                }}
                            >
                                Assign Task
                            </Button>
                        </div>

                        <button
                            onClick={() => toggleAccountStatus(mentor.id, mentor.status, mentor.name)}
                            className={`mt-4 w-full py-2 border border-dashed rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${mentor.status === 'Inactive' ? 'border-green-500/50 text-green-500 hover:bg-green-500/5' : 'border-red-500/30 text-red-500 hover:bg-red-500/5'
                                }`}
                        >
                            <ShieldAlert size={12} />
                            {mentor.status === 'Inactive' ? 'Reactivate Account' : 'Deactivate Account'}
                        </button>
                    </div>
                ))}

                {/* Add Mentor Card */}
                <button
                    onClick={() => setAddMentorModalOpen(true)}
                    className="rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center p-6 text-gray-400 hover:border-brand-orange hover:text-brand-orange transition-all min-h-[300px]"
                >
                    <div className="w-16 h-16 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center mb-4">
                        <Plus size={32} />
                    </div>
                    <span className="font-medium">Recruit New Mentor</span>
                </button>
            </div>

            {/* Task Assignment Modal */}
            <Modal
                isOpen={taskModalOpen}
                onClose={() => setTaskModalOpen(false)}
                title={`Assign Task to ${selectedMentor?.name}`}
            >
                <form onSubmit={handleAssignTask} className="space-y-4">
                    <Input
                        label="Task Description"
                        placeholder="e.g. Conduct Mock Interview for Batch A"
                        value={taskDetails}
                        onChange={(e) => setTaskDetails(e.target.value)}
                        required
                    />
                    <div className="pt-4 flex gap-3">
                        <Button type="button" variant="secondary" onClick={() => setTaskModalOpen(false)} className="flex-1">Cancel</Button>
                        <Button type="submit" className="flex-1">Assign</Button>
                    </div>
                </form>
            </Modal>

            {/* Add Mentor Modal */}
            <Modal
                isOpen={addMentorModalOpen}
                onClose={() => setAddMentorModalOpen(false)}
                title="Onboard New Mentor"
            >
                <form onSubmit={handleAddMentor} className="space-y-4">
                    <Input
                        label="Full Name"
                        placeholder="Sarah Smith"
                        value={newMentor.name}
                        onChange={e => setNewMentor({ ...newMentor, name: e.target.value })}
                        required
                    />
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="sarah@techwing.com"
                        value={newMentor.email}
                        onChange={e => setNewMentor({ ...newMentor, email: e.target.value })}
                        required
                    />
                    <Input
                        label="Specialization"
                        placeholder="e.g. Java Full Stack, AWS"
                        value={newMentor.specialization}
                        onChange={e => setNewMentor({ ...newMentor, specialization: e.target.value })}
                        required
                    />
                    <div className="pt-4 flex gap-3">
                        <Button type="button" variant="secondary" onClick={() => setAddMentorModalOpen(false)} className="flex-1">Cancel</Button>
                        <Button type="submit" className="flex-1">Confirm Onboarding</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default MentorManagement;
