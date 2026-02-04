import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { FolderOpen, Plus, Search, Trash2, FileText, Download, Filter, ExternalLink, X, PlusCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { motion, AnimatePresence } from 'framer-motion';

const ResourceVault = () => {
    const { resources, addResource, deleteResource } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');

    const [formData, setFormData] = useState({
        title: '',
        category: 'Backend',
        type: 'PDF',
        url: ''
    });

    const categories = ['All', 'Frontend', 'Backend', 'Cloud', 'Design', 'Soft Skills'];

    const handleSubmit = (e) => {
        e.preventDefault();
        addResource({
            id: Date.now(),
            ...formData,
        });
        setIsModalOpen(false);
        setFormData({ title: '', category: 'Backend', type: 'PDF', url: '' });
    };

    const filteredResources = resources.filter(r =>
        (filterCategory === 'All' || r.category === filterCategory) &&
        (r.title.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const getIcon = (type) => {
        switch (type) {
            case 'PDF': return <FileText className="text-red-500" />;
            case 'DOC': return <FileText className="text-blue-500" />;
            case 'URL': return <ExternalLink className="text-green-500" />;
            default: return <FileText className="text-gray-500" />;
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <FolderOpen className="text-brand-orange" size={32} />
                        Resource Vault
                    </h1>
                    <p className="text-gray-400 mt-1">Manage study materials and shared documentation</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Find materials..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-orange w-64"
                        />
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="bg-brand-orange hover:bg-brand-orange/90">
                        <PlusCircle size={20} />
                        Upload
                    </Button>
                </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 p-1 bg-white/5 rounded-2xl w-fit overflow-x-auto scollbar-hide">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilterCategory(cat)}
                        className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filterCategory === cat ? 'bg-brand-orange text-white' : 'text-gray-500 hover:text-white'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode='popLayout'>
                    {filteredResources.map((res) => (
                        <motion.div
                            key={res.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="glass-card group p-6 rounded-[2.5rem] border border-white/5 hover:border-brand-orange/30 transition-all duration-500 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                                <FolderOpen size={80} />
                            </div>

                            <div className="flex items-start justify-between mb-4">
                                <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-brand-orange/10 transition-colors">
                                    {getIcon(res.type)}
                                </div>
                                <button
                                    onClick={() => deleteResource(res.id)}
                                    className="p-2 text-gray-700 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-brand-orange transition-colors">{res.title}</h3>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{res.category}</span>
                                <span className="w-1 h-1 rounded-full bg-gray-700" />
                                <span className="text-[10px] font-black text-brand-orange uppercase tracking-widest">{res.type}</span>
                            </div>

                            <div className="mt-8 flex items-center justify-between">
                                <a
                                    href={res.url}
                                    className="flex items-center gap-2 text-xs font-black text-white hover:text-brand-orange transition-colors uppercase tracking-widest"
                                >
                                    Access Now <ExternalLink size={14} />
                                </a>
                                <button className="p-2 text-gray-500 hover:text-white transition-colors">
                                    <Download size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-[#0A0A0B] border border-white/10 rounded-[2.5rem] w-full max-w-xl relative z-10 overflow-hidden"
                        >
                            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-gradient-to-br from-brand-orange/10 to-transparent">
                                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                    <PlusCircle size={24} className="text-brand-orange" />
                                    Add New Resource
                                </h2>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white"><X size={24} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <Input
                                    label="Resource Title"
                                    placeholder="e.g. AWS S3 Reference Guide"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <Select
                                        label="Category"
                                        options={[
                                            { value: 'Frontend', label: 'Frontend' },
                                            { value: 'Backend', label: 'Backend' },
                                            { value: 'Cloud', label: 'Cloud' },
                                            { value: 'Soft Skills', label: 'Soft Skills' }
                                        ]}
                                        value={formData.category}
                                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                                    />
                                    <Select
                                        label="File Type"
                                        options={[
                                            { value: 'PDF', label: 'PDF Document' },
                                            { value: 'DOC', label: 'Word Document' },
                                            { value: 'URL', label: 'External Link' }
                                        ]}
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    />
                                </div>
                                <Input
                                    label="URL / Link"
                                    placeholder="https://example.com/file"
                                    value={formData.url}
                                    onChange={e => setFormData({ ...formData, url: e.target.value })}
                                    required
                                />
                                <div className="pt-4 flex gap-4">
                                    <Button onClick={() => setIsModalOpen(false)} type="button" variant="outline" className="flex-1">Cancel</Button>
                                    <Button type="submit" className="flex-1 bg-brand-orange shadow-glow shadow-brand-orange/20">Add to Vault</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ResourceVault;
