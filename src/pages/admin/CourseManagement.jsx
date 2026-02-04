import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Plus, BookOpen, Clock, Users, Edit3, Trash2, CheckCircle, XCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';

const CourseManagement = () => {
    const { courses, addCourse, updateCourse, deleteCourse, isLoading } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        instructor: '',
        duration: '',
        students: 0,
        image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1470&auto=format&fit=crop'
    });

    const resetForm = () => {
        setFormData({
            title: '',
            instructor: '',
            duration: '',
            students: 0,
            image: '' // Reset or keep default? Let's keep empty so placeholder logic works or user can enter new
        });
        setEditingCourse(null);
        setIsModalOpen(false);
    };

    const handleEdit = (course) => {
        setEditingCourse(course);
        setFormData({
            title: course.title,
            instructor: course.instructor,
            duration: course.duration,
            students: course.students,
            image: course.image
        });
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            deleteCourse(id);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingCourse) {
            updateCourse(editingCourse.id, {
                ...formData,
                students: parseInt(formData.students)
            });
        } else {
            const newCourse = {
                id: Date.now(), // Better ID generation for dynamic adds
                ...formData,
                students: parseInt(formData.students),
                active: true
            };
            addCourse(newCourse);
        }
        resetForm();
    };

    if (isLoading) return <div className="p-8 text-center dark:text-gray-400">Loading Courses...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white">Course Management</h1>
                    <p className="text-gray-500 dark:text-gray-400">Create and manage your curriculum</p>
                </div>
                <Button onClick={() => { setEditingCourse(null); setFormData({ title: '', instructor: '', duration: '', students: 0, image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1470&auto=format&fit=crop' }); setIsModalOpen(true); }} icon={Plus}>Add Course</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {courses.map((course) => (
                    <div key={course.id} className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 h-full flex flex-col group">
                        <div className="h-40 overflow-hidden relative">
                            <img src={course.image} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" alt="" />
                            <div className="absolute top-4 right-4">
                                <span className={`px-2 py-1 rounded-lg text-xs font-bold ${course.active !== false ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {course.active !== false ? 'ACTIVE' : 'INACTIVE'}
                                </span>
                            </div>
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold dark:text-white mb-2">{course.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex items-center gap-1">
                                <Users size={14} /> {course.instructor || 'Lead Mentor'}
                            </p>

                            <div className="grid grid-cols-2 gap-4 mt-auto border-t border-gray-50 dark:border-gray-700 pt-4">
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold">Duration</p>
                                    <p className="font-bold dark:text-white flex items-center gap-1"><Clock size={14} /> {course.duration}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold">Enrollment</p>
                                    <p className="font-bold dark:text-white flex items-center gap-1"><GraduationCap size={14} /> {course.students}</p>
                                </div>
                            </div>

                            <div className="flex gap-2 mt-6">
                                <button
                                    onClick={() => handleEdit(course)}
                                    className="flex-1 py-2 px-4 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                                >
                                    <Edit3 size={16} /> Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(course.id)}
                                    className="p-2 rounded-xl border border-red-100 text-red-500 hover:bg-red-50 transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingCourse ? "Edit Course" : "Create New Course"}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Course Title"
                        placeholder="e.g. Master React & Node.js"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                    />
                    <Input
                        label="Instructor Name"
                        placeholder="John Doe"
                        value={formData.instructor}
                        onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                        required
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Duration"
                            placeholder="6 Months"
                            value={formData.duration}
                            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                            required
                        />
                        <Input
                            label="Initial Students"
                            type="number"
                            value={formData.students}
                            onChange={(e) => setFormData({ ...formData, students: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cover Image URL</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white transition-all outline-none focus:ring-2 focus:ring-brand-orange"
                            value={formData.image}
                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="button" variant="secondary" className="flex-1" onClick={resetForm}>Cancel</Button>
                        <Button type="submit" className="flex-1">{editingCourse ? "Update Course" : "Create Course"}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

// Using a local icon for enrollment if GraduationCap not locally defined in the file scope
const GraduationCap = ({ size, className }) => <Users size={size} className={className} />;

export default CourseManagement;
