import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Award, Search, Plus, Trash2, CheckCircle, Download, UserCheck } from 'lucide-react';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';

const CertificationManagement = () => {
    const { users, courses, isLoading } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Mock Issued Certificates Log
    const [issuedCertificates, setIssuedCertificates] = useState([
        { id: 'C101', traineeId: 'TR001', traineeName: 'Amit Sharma', course: 'Full Stack Java', date: '2024-01-15' },
        { id: 'C102', traineeId: 'TR002', traineeName: 'Sneha Patil', course: 'UI/UX Design', date: '2024-01-20' },
    ]);

    const [formData, setFormData] = useState({
        traineeId: '',
        course: '',
        date: new Date().toISOString().split('T')[0]
    });

    const trainees = users.filter(u => u.role === 'trainee');
    const traineeOptions = trainees.map(t => ({ value: t.id, label: `${t.name} (${t.id})` }));
    const courseOptions = courses.map(c => ({ value: c.title, label: c.title }));

    const handleIssue = (e) => {
        e.preventDefault();
        const trainee = users.find(u => u.id === formData.traineeId);
        const newCert = {
            id: `C${100 + issuedCertificates.length + 1}`,
            traineeId: formData.traineeId,
            traineeName: trainee?.name || 'Unknown',
            course: formData.course,
            date: formData.date
        };
        setIssuedCertificates([newCert, ...issuedCertificates]);
        setIsModalOpen(false);
        setFormData({ traineeId: '', course: '', date: new Date().toISOString().split('T')[0] });
    };

    const revokeCert = (id) => {
        if (window.confirm('Are you sure you want to revoke this certificate?')) {
            setIssuedCertificates(issuedCertificates.filter(c => c.id !== id));
        }
    };

    if (isLoading) return <div className="p-8 text-center dark:text-gray-400">Loading Certifications...</div>;

    const filteredCerts = issuedCertificates.filter(c =>
        c.traineeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white tracking-tight">Certification Center</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Issue and manage digital credentials</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} icon={Plus}>Issue Certificate</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Summary Stats */}
                <div className="bg-brand-orange text-white p-6 rounded-[2rem] flex flex-col justify-between">
                    <Award size={32} opacity={0.5} />
                    <div className="mt-8">
                        <p className="text-sm font-bold opacity-80 uppercase tracking-wider">Total Issued</p>
                        <p className="text-4xl font-black">{issuedCertificates.length}</p>
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-700">
                    <UserCheck className="text-green-500" size={32} />
                    <div className="mt-8">
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Eligible Trainees</p>
                        <p className="text-4xl font-black dark:text-white">12</p>
                    </div>
                </div>

                {/* Log Table */}
                <div className="lg:col-span-4 bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden mt-2">
                    <div className="p-6 border-b border-gray-50 dark:border-gray-700 flex flex-col md:flex-row justify-between gap-4">
                        <h3 className="font-bold dark:text-white text-xl">Issued Certificates Log</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search by trainee or ID..."
                                className="pl-10 pr-4 py-2 rounded-full bg-gray-50 dark:bg-gray-900 dark:text-white border-none text-sm outline-none focus:ring-2 focus:ring-brand-orange w-64"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50/50 dark:bg-gray-900/50 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Cert ID</th>
                                    <th className="px-6 py-4">Trainee</th>
                                    <th className="px-6 py-4">Course</th>
                                    <th className="px-6 py-4">Issue Date</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                                {filteredCerts.map((cert) => (
                                    <tr key={cert.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4 font-mono text-xs font-bold text-brand-orange">{cert.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center text-xs font-bold">
                                                    {cert.traineeName.charAt(0)}
                                                </div>
                                                <span className="font-bold text-sm dark:text-white">{cert.traineeName}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 font-medium">{cert.course}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{cert.date}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"><Download size={16} /></button>
                                                <button onClick={() => revokeCert(cert.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredCerts.length === 0 && (
                            <div className="py-20 text-center text-gray-400 font-medium">No certificates found matching your search.</div>
                        )}
                    </div>
                </div>
            </div>

            {/* Issue Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Issue Professional Certificate"
            >
                <form onSubmit={handleIssue} className="space-y-6">
                    <Select
                        label="Select Trainee"
                        options={traineeOptions}
                        value={formData.traineeId}
                        onChange={(e) => setFormData({ ...formData, traineeId: e.target.value })}
                        required
                    />
                    <Select
                        label="Course Completed"
                        options={courseOptions}
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        required
                    />
                    <Input
                        label="Certification Date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                    />
                    <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-2xl flex gap-3 border border-green-100 dark:border-green-900/20">
                        <CheckCircle className="text-green-500 shrink-0" size={20} />
                        <p className="text-xs text-green-700 dark:text-green-500 font-medium">Issuing a certificate will automatically notify the trainee and add it to their Digital Wallet.</p>
                    </div>
                    <div className="flex gap-3">
                        <Button type="button" variant="secondary" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit" className="flex-1" icon={Award}>Issue Now</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default CertificationManagement;
