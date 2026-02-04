import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Upload, FileText, Download, CheckCircle, AlertCircle, RefreshCw, Layers, Zap, X } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const BulkOperations = () => {
    const { addAuditLog, addUser } = useData();
    const [fileContent, setFileContent] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [stats, setStats] = useState(null);

    const handleImport = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate processing
        setTimeout(() => {
            try {
                const data = JSON.parse(fileContent);
                if (!Array.isArray(data)) throw new Error('Root must be an array');

                data.forEach(item => {
                    addUser({
                        id: `t${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
                        role: 'trainee',
                        status: 'Active',
                        ...item
                    });
                });

                setStats({ count: data.length, success: true });
                addAuditLog({
                    action: 'Bulk Import Success',
                    user: 'Admin',
                    details: `Imported ${data.length} trainees via JSON.`
                });
            } catch (err) {
                setStats({ error: err.message, success: false });
            } finally {
                setIsProcessing(false);
                setFileContent('');
            }
        }, 1500);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Layers className="text-brand-orange" size={32} />
                        Bulk Operations
                    </h1>
                    <p className="text-gray-400 mt-1">Scale your platform with mass data processing</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Importer Form */}
                <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-gradient-to-br from-brand-orange/5 to-transparent flex flex-col">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-4 rounded-2xl bg-brand-orange/20 text-brand-orange"><Upload size={28} /></div>
                        <div>
                            <h2 className="text-2xl font-black text-white">JSON Data Importer</h2>
                            <p className="text-sm text-gray-500 font-medium">Auto-generate trainee accounts</p>
                        </div>
                    </div>

                    <form onSubmit={handleImport} className="space-y-6 flex-1 flex flex-col">
                        <div className="relative flex-1">
                            <textarea
                                value={fileContent}
                                onChange={(e) => setFileContent(e.target.value)}
                                className="w-full h-64 bg-black/40 border border-white/10 rounded-[2rem] p-8 text-white font-mono text-xs focus:ring-2 focus:ring-brand-orange outline-none resize-none"
                                placeholder={`[ \n  { "name": "John Doe", "email": "john@example.com" }, \n  ... \n]`}
                                required
                            />
                            <div className="absolute top-4 right-8">
                                <span className="text-[10px] font-black text-gray-700 uppercase tracking-widest">JSON Workspace</span>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={isProcessing}
                            className="w-full bg-brand-orange py-5 shadow-glow shadow-brand-orange/20 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-3"
                        >
                            {isProcessing ? <RefreshCw size={18} className="animate-spin" /> : <Zap size={18} />}
                            {isProcessing ? 'Processing Batch...' : 'Initiate Mass Onboarding'}
                        </Button>
                    </form>
                </div>

                {/* Info & Template Section */}
                <div className="space-y-8">
                    <div className="glass-card p-10 rounded-[3rem] border border-white/5">
                        <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2">
                            <FileText size={20} className="text-blue-500" /> Import Guidelines
                        </h3>
                        <div className="space-y-4">
                            {[
                                'Ensure all emails are unique systems-wide.',
                                'Supported formats: JSON Array of Objects.',
                                'Mandatory fields: name, email.',
                                'Default password will be set to "TechWing2024".'
                            ].map((text, i) => (
                                <div key={i} className="flex gap-4 items-start">
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 shrink-0" />
                                    <p className="text-sm text-gray-400 font-medium leading-relaxed">{text}</p>
                                </div>
                            ))}
                        </div>
                        <Button variant="outline" className="w-full mt-10 border-white/10 text-[10px] h-14 uppercase tracking-widest flex items-center justify-center gap-2">
                            <Download size={16} /> Download CSV Template
                        </Button>
                    </div>

                    <AnimatePresence>
                        {stats && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`glass-card p-8 rounded-[3rem] border ${stats.success ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'}`}
                            >
                                <div className="flex items-center gap-4">
                                    {stats.success ? <CheckCircle className="text-green-500" /> : <AlertCircle className="text-red-500" />}
                                    <div>
                                        <p className="text-sm font-bold text-white">
                                            {stats.success ? `Successfully imported ${stats.count} trainees!` : `Import failed: ${stats.error}`}
                                        </p>
                                        <button onClick={() => setStats(null)} className="text-[10px] text-gray-500 underline mt-1">Clear Status</button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default BulkOperations;
