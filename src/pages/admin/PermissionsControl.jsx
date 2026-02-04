import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Shield, Lock, Eye, Edit3, Trash2, CheckCircle, AlertCircle, RefreshCw, Key } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';

const PermissionsControl = () => {
    const { addAuditLog } = useData();
    const [roles, setRoles] = useState([
        {
            name: 'Mentor',
            permissions: [
                { id: 'p1', label: 'View Own Batches', status: true },
                { id: 'p2', label: 'Create Curriculum', status: true },
                { id: 'p3', label: 'Manage Attendance', status: true },
                { id: 'p4', label: 'Conduct Exams', status: true },
                { id: 'p5', label: 'Delete Student Data', status: false },
                { id: 'p6', label: 'Access Financials', status: false }
            ]
        },
        {
            name: 'Trainee',
            permissions: [
                { id: 't1', label: 'View Courses', status: true },
                { id: 't2', label: 'Submit Tasks', status: true },
                { id: 't3', label: 'Review Feedback', status: true },
                { id: 't4', label: 'Download Materials', status: true },
                { id: 't5', label: 'Access Community', status: true },
                { id: 't6', label: 'Modify Course Content', status: false }
            ]
        }
    ]);

    const [isSaving, setIsSaving] = useState(false);

    const togglePermission = (roleIdx, permIdx) => {
        const newRoles = [...roles];
        newRoles[roleIdx].permissions[permIdx].status = !newRoles[roleIdx].permissions[permIdx].status;
        setRoles(newRoles);
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            addAuditLog({
                action: 'Global Permissions Updated',
                user: 'Admin',
                details: 'Modified access levels for Mentors and Trainees.'
            });
        }, 1200);
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Lock className="text-brand-orange" size={32} />
                        Permissions & Governance
                    </h1>
                    <p className="text-gray-400 mt-1">Define granular access levels for user groups</p>
                </div>
                <Button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-brand-orange px-8 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3"
                >
                    {isSaving ? <RefreshCw size={18} className="animate-spin" /> : <Shield size={18} />}
                    {isSaving ? 'Encrypting Policy...' : 'Push Policy Update'}
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {roles.map((role, roleIdx) => (
                    <div key={role.name} className="glass-card rounded-[3rem] border border-white/5 overflow-hidden flex flex-col">
                        <div className="p-10 border-b border-white/5 bg-white/[0.02]">
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-2xl font-black text-white">{role.name} Group</h2>
                                <span className="px-3 py-1 bg-brand-orange/10 text-brand-orange text-[9px] font-black uppercase tracking-widest rounded-full border border-brand-orange/20">System Role</span>
                            </div>
                            <p className="text-xs text-gray-500 font-medium">Configure what users in this group can access by default.</p>
                        </div>

                        <div className="p-10 space-y-6 flex-1">
                            {role.permissions.map((perm, permIdx) => (
                                <div key={perm.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-lg ${perm.status ? 'text-green-500 bg-green-500/10' : 'text-red-500 bg-red-500/10'}`}>
                                            {perm.status ? <Eye size={16} /> : <Lock size={16} />}
                                        </div>
                                        <span className={`text-sm font-bold ${perm.status ? 'text-white' : 'text-gray-500'}`}>{perm.label}</span>
                                    </div>
                                    <button
                                        onClick={() => togglePermission(roleIdx, permIdx)}
                                        className={`w-12 h-6 rounded-full transition-all relative ${perm.status ? 'bg-green-500' : 'bg-gray-800'}`}
                                    >
                                        <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${perm.status ? 'left-6.5' : 'left-0.5'}`} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="p-10 bg-white/[0.01] border-t border-white/5">
                            <div className="flex items-center gap-3 p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10 text-blue-400">
                                <Key size={16} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Changes affect existing users instantly</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Critical Override */}
            <div className="glass-card p-10 rounded-[3rem] border border-red-500/20 bg-red-500/5 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center text-red-500">
                        <AlertCircle size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-white">Emergency Lockdown</h3>
                        <p className="text-sm text-gray-400 font-medium">Revoke all non-admin permissions across the platform in case of a security breach.</p>
                    </div>
                </div>
                <Button className="bg-red-500 px-10 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-glow shadow-red-500/20">
                    Initiate Lockdown
                </Button>
            </div>
        </div>
    );
};

export default PermissionsControl;
