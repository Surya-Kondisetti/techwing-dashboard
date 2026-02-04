import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { TrendingUp, Plus, Edit2, Trash2, Search, X, Image as ImageIcon } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { motion, AnimatePresence } from 'framer-motion';

const PlacementManagement = () => {
    const { placements, addPlacement, updatePlacement, deletePlacement } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlacement, setEditingPlacement] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState({
        studentName: '',
        company: '',
        package: '',
        role: '',
        image: ''
    });

    const resetForm = () => {
        setFormData({
            studentName: '',
            company: '',
            package: '',
            role: '',
            image: ''
        });
        setEditingPlacement(null);
        setIsModalOpen(false);
    };

    const handleEdit = (placement) => {
        setEditingPlacement(placement);
        setFormData({
            studentName: placement.studentName,
            company: placement.company,
            package: placement.package,
            role: placement.role,
            image: placement.image || ''
        });
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this placement record?')) {
            deletePlacement(id);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingPlacement) {
            updatePlacement(editingPlacement.id, formData);
        } else {
            addPlacement({
                id: Date.now(),
                ...formData
            });
        }
        resetForm();
    };

    const filteredPlacements = placements.filter(p =>
        p.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <TrendingUp className="text-brand-orange" size={32} />
                        Placement Management
                    </h1>
                    <p className="text-gray-400 mt-1">Track and showcase trainee career success</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search student or company..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="bg-brand-orange hover:bg-brand-orange/90">
                        <Plus size={20} />
                        Add Placement
                    </Button>
                </div>
            </div>

            {/* Placements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPlacements.map((placement, index) => (
                    <motion.div
                        key={placement.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-[#0A0A0B] border border-white/5 rounded-3xl p-6 hover:border-brand-orange/30 transition-all group relative overflow-hidden"
                    >
                        {/* Glass Overlay Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <img
                                    src={placement.image || `https://ui-avatars.com/api/?name=${placement.studentName}&background=random`}
                                    alt={placement.studentName}
                                    className="w-16 h-16 rounded-2xl border-2 border-white/10 object-cover shadow-xl"
                                />
                                <div className="flex gap-2">
                                    <button onClick={() => handleEdit(placement)} className="p-2 bg-white/5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                                        <Edit2 size={16} />
                                    </button>
                                    <button onClick={() => handleDelete(placement.id)} className="p-2 bg-white/5 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-lg font-bold text-white group-hover:text-brand-orange transition-colors">{placement.studentName}</h3>
                                <div className="space-y-1">
                                    <p className="text-sm text-gray-400 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                                        {placement.company}
                                    </p>
                                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">{placement.role}</p>
                                </div>
                                <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                                    <span className="text-brand-orange font-black text-lg">{placement.package}</span>
                                    <span className="text-[10px] text-gray-500 font-bold px-2 py-1 bg-white/5 rounded-full">PLACED</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Add/Edit Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={resetForm}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-[#0A0A0B] border border-white/10 rounded-[2.5rem] w-full max-w-lg relative z-10 overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 border-b border-white/5 flex justify-between items-center">
                                <h2 className="text-2xl font-bold text-white">
                                    {editingPlacement ? 'Edit Placement' : 'Add New Placement'}
                                </h2>
                                <button onClick={resetForm} className="text-gray-400 hover:text-white transition-colors">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <div className="grid grid-cols-1 gap-6">
                                    <Input
                                        label="Student Name"
                                        placeholder="Enter full name"
                                        value={formData.studentName}
                                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                                        required
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="Company"
                                            placeholder="Company Name"
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            required
                                        />
                                        <Input
                                            label="Package (LPA)"
                                            placeholder="e.g. 12 LPA"
                                            value={formData.package}
                                            onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <Input
                                        label="Role"
                                        placeholder="e.g. Software Engineer"
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                        required
                                    />
                                    <Input
                                        label="Image URL (Optional)"
                                        placeholder="Paste image address"
                                        value={formData.image}
                                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                        icon={ImageIcon}
                                    />
                                </div>

                                <div className="pt-4 flex gap-4">
                                    <Button onClick={resetForm} type="button" variant="outline" className="flex-1">
                                        Cancel
                                    </Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange hover:bg-brand-orange/90">
                                        {editingPlacement ? 'Update Record' : 'Save Placement'}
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

export default PlacementManagement;
