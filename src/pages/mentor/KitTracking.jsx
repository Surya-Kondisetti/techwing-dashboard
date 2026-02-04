import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Package, Search, Plus, Trash2, Check, User, Shirt, CreditCard, ShoppingBag, X } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { motion, AnimatePresence } from 'framer-motion';

const KitTracking = () => {
    const { studentKits, addKitRecord, deleteKitRecord, users } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const trainees = users.filter(u => u.role === 'trainee');
    const traineeOptions = trainees.map(t => ({ value: t.name, label: t.name }));

    const [formData, setFormData] = useState({
        student: '',
        kitType: 'Standard Bundle',
        items: ['T-Shirt', 'ID Card', 'Bag'],
        status: 'Delivered'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addKitRecord({
            id: Date.now(),
            ...formData,
            date: new Date().toLocaleDateString()
        });
        setIsModalOpen(false);
    };

    const filteredKits = studentKits.filter(k =>
        k.student.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Package className="text-brand-orange" size={32} />
                        Kit Tracking
                    </h1>
                    <p className="text-gray-400 mt-1">Manage distribution of study kits and uniforms</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Student name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="bg-brand-orange">
                        <Plus size={20} /> Record Issue
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredKits.map((record) => (
                    <motion.div
                        key={record.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-6 rounded-[2.5rem] border border-white/5 relative group"
                    >
                        <button
                            onClick={() => deleteKitRecord(record.id)}
                            className="absolute top-6 right-6 p-2 text-gray-700 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <Trash2 size={16} />
                        </button>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange font-bold text-lg">
                                {record.student.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{record.student}</h3>
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none mt-1">Issued on {record.date}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5">
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Kit Type</span>
                                <span className="text-xs font-bold text-white">{record.kitType}</span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {record.items.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-gray-300">
                                        {item === 'T-Shirt' && <Shirt size={12} className="text-brand-orange" />}
                                        {item === 'ID Card' && <CreditCard size={12} className="text-brand-orange" />}
                                        {item === 'Bag' && <ShoppingBag size={12} className="text-brand-orange" />}
                                        {item}
                                    </div>
                                ))}
                            </div>

                            <div className={`mt-4 py-3 rounded-2xl text-center border text-[10px] font-black uppercase tracking-[0.2em] ${record.status === 'Delivered' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                                }`}>
                                {record.status}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-[#0A0A0B] border border-white/10 rounded-[3rem] w-full max-w-xl relative z-10 p-8"
                        >
                            <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
                                <h2 className="text-2xl font-black text-white">Record Kit Issue</h2>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white"><X size={24} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <Select
                                    label="Select Student"
                                    options={traineeOptions}
                                    value={formData.student}
                                    onChange={e => setFormData({ ...formData, student: e.target.value })}
                                    required
                                />
                                <Select
                                    label="Kit Package"
                                    options={[
                                        { value: 'Standard Bundle', label: 'Standard Bundle' },
                                        { value: 'Premium Bundle', label: 'Premium Bundle' },
                                        { value: 'Placement Kit', label: 'Placement Kit' }
                                    ]}
                                    value={formData.kitType}
                                    onChange={e => setFormData({ ...formData, kitType: e.target.value })}
                                />
                                <div className="space-y-3">
                                    <label className="text-sm font-bold text-gray-400">Items Included</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {['T-Shirt', 'ID Card', 'Bag'].map(item => (
                                            <button
                                                key={item}
                                                type="button"
                                                onClick={() => {
                                                    const newItems = formData.items.includes(item)
                                                        ? formData.items.filter(i => i !== item)
                                                        : [...formData.items, item];
                                                    setFormData({ ...formData, items: newItems });
                                                }}
                                                className={`p-3 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${formData.items.includes(item) ? 'bg-brand-orange border-brand-orange text-white' : 'bg-white/5 border-white/5 text-gray-500'
                                                    }`}
                                            >
                                                {item}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <Button type="submit" className="w-full bg-brand-orange py-4 mt-4">Confirm Distribution</Button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default KitTracking;
