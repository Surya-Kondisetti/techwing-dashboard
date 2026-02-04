import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { QrCode, CheckSquare, Search, AlertCircle, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';

const Attendance = () => {
    const { users, updateUser } = useData();
    const [mode, setMode] = useState('manual'); // 'scan' or 'manual'
    const [scanResult, setScanResult] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Filter trainees
    const trainees = users.filter(u => u.role === 'trainee');

    // Derived state for the list
    const filteredTrainees = trainees.filter(t =>
        (t.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (t.email || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    const markPresent = (traineeId) => {
        const trainee = users.find(u => u.id === traineeId);
        if (trainee) {
            // Update attendance - simplistic logic: +1% for demo
            const currentAttendance = trainee.attendance || 0;
            const newAttendance = Math.min(100, currentAttendance + 1);
            updateUser(traineeId, { attendance: newAttendance, lastPresent: new Date().toISOString() });

            return true;
        }
        return false;
    };

    // QR Scanner Effect
    useEffect(() => {
        if (mode === 'scan') {
            const scanner = new Html5QrcodeScanner(
                "reader",
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0
                },
                /* verbose= */ false
            );

            scanner.render((decodedText) => {
                try {
                    const data = JSON.parse(decodedText);

                    if (data.type === 'student_profile') {
                        // Find student by PIN or email/phone
                        const trainee = trainees.find(t =>
                            t.id === data.pin ||
                            t.email === data.email ||
                            t.name === data.name
                        );

                        if (trainee) {
                            markPresent(trainee.id);
                            setScanResult({
                                success: true,
                                name: trainee.name,
                                id: trainee.id,
                                info: `Verified: ${trainee.enrolledCourse}`
                            });
                        } else {
                            setScanResult({
                                success: false,
                                message: 'Student not found in this organization.',
                                raw: data.name
                            });
                        }
                    } else if (data.type === 'class_attendance') {
                        setScanResult({
                            success: true,
                            message: 'Class Session Verified',
                            info: `Course: ${data.course}`
                        });
                        // Maybe mark the whole class? For now just visual success
                    } else {
                        setScanResult({ success: false, message: 'Invalid QR Format' });
                    }
                } catch (e) {
                    // Fallback for raw ID strings
                    const success = markPresent(decodedText);
                    if (success) {
                        const t = trainees.find(u => u.id === decodedText);
                        setScanResult({ success: true, id: decodedText, name: t?.name });
                    } else {
                        setScanResult({ success: false, message: 'Invalid QR or Student ID', raw: decodedText });
                    }
                }

                // Clear feedback after 4 seconds
                setTimeout(() => setScanResult(null), 4000);
            }, (error) => {
                // Ignore frequent scan errors
            });

            return () => {
                scanner.clear().catch(error => console.error("Scanner cleanup failed", error));
            };
        }
    }, [mode]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white">Attendance</h1>
                    <p className="text-gray-500 dark:text-gray-400">Mark daily attendance for your batch</p>
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-xl flex">
                    <button
                        onClick={() => setMode('manual')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${mode === 'manual' ? 'bg-white dark:bg-gray-700 shadow-sm text-brand-orange' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400'}`}
                    >
                        <CheckSquare size={16} /> Manual
                    </button>
                    <button
                        onClick={() => setMode('scan')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${mode === 'scan' ? 'bg-white dark:bg-gray-700 shadow-sm text-brand-orange' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400'}`}
                    >
                        <QrCode size={16} /> QR Scan
                    </button>
                </div>
            </div>

            {mode === 'scan' ? (
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center min-h-[400px]">
                    <div id="reader" className="w-full max-w-sm overflow-hidden rounded-xl border-2 border-brand-orange/20"></div>
                    <p className="mt-4 text-gray-500">Point camera at trainee's QR Code</p>

                    {scanResult && (
                        <div className={`mt-8 p-6 rounded-3xl w-full max-w-sm border-2 animate-in zoom-in duration-300 ${scanResult.success
                            ? 'bg-green-500/10 border-green-500/20 text-green-400'
                            : 'bg-red-500/10 border-red-500/20 text-red-400'
                            }`}>
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${scanResult.success ? 'bg-green-500/20' : 'bg-red-500/20'
                                    }`}>
                                    {scanResult.success ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                                </div>
                                <div className="flex-1">
                                    <p className="font-black text-lg uppercase tracking-tight">
                                        {scanResult.success ? 'Success' : 'Failed'}
                                    </p>
                                    <p className="text-sm font-bold opacity-80">
                                        {scanResult.name || scanResult.message}
                                    </p>
                                    {scanResult.info && (
                                        <p className="text-[10px] uppercase font-black tracking-widest mt-1 opacity-50">
                                            {scanResult.info}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search by name..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none"
                            />
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Trainee</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Course</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Today's Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {filteredTrainees.map((trainee) => (
                                    <tr key={trainee.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img src={trainee.avatar} alt="" className="w-10 h-10 rounded-full" />
                                                <div>
                                                    <h4 className="font-medium dark:text-white">{trainee.name}</h4>
                                                    <p className="text-xs text-gray-500">{trainee.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm text-gray-600 dark:text-gray-300">{trainee.enrolledCourse}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {/* Placeholder logic for 'Today' - normally would check an attendance logs array */}
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                                                Not Marked
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => markPresent(trainee.id)}
                                            >
                                                Mark Present
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Attendance;
