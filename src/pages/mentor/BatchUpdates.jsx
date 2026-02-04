import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { LayoutGrid, List, Search, Clock, AlertTriangle, CheckCircle2, MessageSquare } from 'lucide-react';
import Button from '../../components/ui/Button';

const BatchUpdates = () => {
    const { dailyUpdates, users, isLoading } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('list'); // list or grid

    if (isLoading) return <div className="p-8 text-center dark:text-gray-400">Loading Batch Activity...</div>;

    const filteredUpdates = dailyUpdates.filter(u =>
        (u.traineeName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (u.batch || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white tracking-tight">Batch <span className="text-brand-orange">Pulse</span></h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Real-time daily progress from your trainees</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Filter by name or batch..."
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {filteredUpdates.map((update) => (
                    <div key={update.id} className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                        <div className="flex flex-col md:flex-row justify-between gap-6">
                            <div className="flex-1 space-y-4">
                                <div className="flex items-center justify-between border-b dark:border-gray-700 pb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center font-bold text-sm">
                                            {(update.traineeName || "?").charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-bold dark:text-white">{update.traineeName}</h3>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{update.batch} • {update.date}</p>
                                        </div>
                                    </div>
                                    {update.blockers && (
                                        <div className="flex items-center gap-1.5 px-3 py-1 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-full text-[10px] font-bold uppercase ring-1 ring-red-100 dark:ring-red-900/20">
                                            <AlertTriangle size={12} /> Blocker Reported
                                        </div>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Done Today</p>
                                        <p className="text-sm dark:text-gray-300 leading-relaxed font-medium">{update.today}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Next Step</p>
                                        <p className="text-sm dark:text-gray-400 leading-relaxed font-medium italic opacity-80">{update.tomorrow}</p>
                                    </div>
                                </div>

                                {update.blockers && (
                                    <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border-l-4 border-red-500">
                                        <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-1">Blocker Detail</p>
                                        <p className="text-sm dark:text-gray-300 font-bold">{update.blockers}</p>
                                    </div>
                                )}
                            </div>

                            <div className="md:w-48 flex flex-col justify-between border-l dark:border-gray-700 pl-6 gap-4">
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase">
                                        <span>Review status</span>
                                        <CheckCircle2 size={14} className="text-green-500" />
                                    </div>
                                    <p className="text-xs font-bold dark:text-white">Automatically Logged</p>
                                </div>
                                <Button variant="secondary" className="w-full !rounded-xl !p-2 !text-xs" icon={MessageSquare}>Acknowledge</Button>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredUpdates.length === 0 && (
                    <div className="py-20 text-center bg-white dark:bg-gray-800 rounded-[3rem] border border-dashed border-gray-200 dark:border-gray-700">
                        <Clock className="mx-auto text-gray-300 mb-4" size={48} />
                        <h3 className="text-xl font-bold dark:text-white">No updates yet</h3>
                        <p className="text-gray-400 max-w-xs mx-auto mt-2">Activity will appear here as soon as trainees start logging their daily progress.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BatchUpdates;
