import React from 'react';
import { Check, X, Calendar, User, Clock } from 'lucide-react';
import { useData } from '../../context/DataContext';

const LeaveManagement = () => {
    const { traineeLeaves, updateTraineeLeaveStatus, isLoading } = useData();

    const pendingLeaves = traineeLeaves.filter(leave => leave.status === 'Pending');

    const handleApprove = async (id) => {
        if (window.confirm('Approve this leave request?')) {
            await updateTraineeLeaveStatus(id, 'Approved');
        }
    };

    const handleReject = async (id) => {
        const reason = window.prompt('Enter rejection reason:');
        if (reason) {
            await updateTraineeLeaveStatus(id, 'Rejected', reason);
        }
    };

    if (isLoading) {
        return <div className="p-8 text-center text-gray-500">Loading leave requests...</div>;
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold dark:text-white">Leave Management</h1>
                <p className="text-gray-500 dark:text-gray-400">Review and manage trainee leave requests</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold dark:text-white flex items-center gap-2">
                        <Clock className="text-brand-orange" size={20} /> Pending Requests
                    </h2>
                    {pendingLeaves.length > 0 ? (
                        <span className="bg-brand-orange/10 text-brand-orange px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                            {pendingLeaves.length} New
                        </span>
                    ) : (
                        <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold">
                            All Caught Up
                        </span>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-900/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Trainee</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Dates</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Reason</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {pendingLeaves.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500 text-sm">
                                        No pending leave requests found.
                                    </td>
                                </tr>
                            ) : (
                                pendingLeaves.map((leave) => (
                                    <tr key={leave._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={leave.trainee?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(leave.trainee?.name || 'User')}&background=random`}
                                                    className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-600"
                                                    alt=""
                                                />
                                                <div>
                                                    <div className="font-bold dark:text-gray-200">{leave.trainee?.name || 'Unknown Trainee'}</div>
                                                    <div className="text-xs text-gray-500">{leave.trainee?.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 px-3 py-1 rounded-lg w-fit">
                                                <Calendar size={14} className="text-gray-400" />
                                                <span className="font-mono text-xs">
                                                    {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm text-gray-600 dark:text-gray-300 max-w-xs">{leave.reason}</p>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleApprove(leave._id)}
                                                    className="p-2 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 border border-green-200 transition-all hover:scale-105"
                                                    title="Approve"
                                                >
                                                    <Check size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleReject(leave._id)}
                                                    className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 transition-all hover:scale-105"
                                                    title="Reject"
                                                >
                                                    <X size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default LeaveManagement;
