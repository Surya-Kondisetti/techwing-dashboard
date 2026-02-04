import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { CalendarCheck, Download, Check, X, Search, Filter, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import { courses } from '../../data/mockData';
import Select from '../../components/ui/Select';
import Input from '../../components/ui/Input';
import { useData } from '../../context/DataContext';

const AttendanceLeave = () => {
    const { generatedQRs, addGeneratedQR, deleteGeneratedQR } = useData();
    const [selectedCourse, setSelectedCourse] = useState(courses[0].title);
    const [qrValue, setQrValue] = useState('');
    const [qrMode, setQrMode] = useState('class'); // 'class' or 'student'
    const [studentDetails, setStudentDetails] = useState({
        name: '', email: '', phone: '', branch: '', pin: ''
    });
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCourse, setFilterCourse] = useState('All');

    // Generate a dynamic QR code value based on mode
    const generateQRCode = () => {
        if (qrMode === 'class') {
            const today = new Date().toISOString().split('T')[0];
            const value = JSON.stringify({
                type: 'class_attendance',
                course: selectedCourse,
                date: today,
                validUntil: Date.now() + 3600000 // Valid for 1 hour
            });
            setQrValue(value);
            addGeneratedQR({
                id: Date.now(),
                type: 'class',
                course: selectedCourse,
                date: today,
                value: value,
                timestamp: new Date().toLocaleString()
            });
        } else {
            // Student Mode
            const value = JSON.stringify({
                type: 'student_profile',
                course: selectedCourse,
                ...studentDetails,
                generatedAt: Date.now()
            });
            setQrValue(value);
            addGeneratedQR({
                id: Date.now(),
                type: 'student',
                course: selectedCourse,
                ...studentDetails,
                value: value,
                timestamp: new Date().toLocaleString()
            });
        }
    };

    // Filtered QRs
    const filteredQRs = generatedQRs.filter(qr => {
        const matchesSearch = qr.type === 'class'
            ? qr.course.toLowerCase().includes(searchQuery.toLowerCase())
            : (qr.name?.toLowerCase().includes(searchQuery.toLowerCase()) || qr.pin?.includes(searchQuery));
        const matchesCourse = filterCourse === 'All' || qr.course === filterCourse;
        return matchesSearch && matchesCourse;
    });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold dark:text-white">Attendance & Leave</h1>
                <p className="text-gray-500 dark:text-gray-400">Manage daily attendance and leave requests</p>
            </div>

            <div className="flex justify-center">
                {/* QR Code Generator */}
                <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center">
                    <div className="w-full mb-6 text-center">
                        <h2 className="text-xl font-bold dark:text-white mb-2">QR Generator</h2>
                        <p className="text-sm text-gray-500">Create codes for attendance or trainee profiles</p>
                    </div>

                    {/* Mode Toggle */}
                    <div className="flex bg-gray-100 dark:bg-gray-700/50 p-1 rounded-xl mb-6 w-full">
                        <button
                            onClick={() => { setQrMode('class'); setQrValue(''); }}
                            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${qrMode === 'class' ? 'bg-white dark:bg-gray-600 shadow-sm text-brand-orange' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                        >
                            Class QR
                        </button>
                        <button
                            onClick={() => { setQrMode('student'); setQrValue(''); }}
                            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${qrMode === 'student' ? 'bg-white dark:bg-gray-600 shadow-sm text-brand-orange' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
                        >
                            Student QR
                        </button>
                    </div>

                    <div className="w-full space-y-4 mb-6">
                        <Select
                            label="Select Course"
                            options={courses.map(c => ({ value: c.title, label: c.title }))}
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                        />

                        {qrMode === 'student' && (
                            <div className="space-y-3 animate-in fade-in slide-in-from-top-4 duration-300">
                                <Input
                                    placeholder="Trainee Name"
                                    value={studentDetails.name}
                                    onChange={(e) => setStudentDetails({ ...studentDetails, name: e.target.value })}
                                />
                                <Input
                                    placeholder="Email Address"
                                    value={studentDetails.email}
                                    onChange={(e) => setStudentDetails({ ...studentDetails, email: e.target.value })}
                                />
                                <div className="grid grid-cols-2 gap-3">
                                    <Input
                                        placeholder="Phone Number"
                                        value={studentDetails.phone}
                                        onChange={(e) => setStudentDetails({ ...studentDetails, phone: e.target.value })}
                                    />
                                    <Input
                                        placeholder="Branch"
                                        value={studentDetails.branch}
                                        onChange={(e) => setStudentDetails({ ...studentDetails, branch: e.target.value })}
                                    />
                                </div>
                                <Input
                                    placeholder="PIN Number"
                                    value={studentDetails.pin}
                                    onChange={(e) => setStudentDetails({ ...studentDetails, pin: e.target.value })}
                                />
                            </div>
                        )}
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6 shadow-inner">
                        {qrValue ? (
                            <div className="flex flex-col items-center">
                                <QRCodeCanvas id="generated-qr" value={qrValue} size={180} level={"H"} includeMargin={true} />
                                <p className="text-[10px] text-gray-400 mt-2 font-mono break-all max-w-[200px] text-center">
                                    {qrMode === 'class' ? 'Class Token Generated' : `ID: ${studentDetails.pin}`}
                                </p>
                            </div>
                        ) : (
                            <div className="w-[180px] h-[180px] bg-gray-50 dark:bg-gray-900/10 flex flex-col items-center justify-center text-gray-400 text-xs rounded-lg border-2 border-dashed border-gray-200">
                                <div className="mb-2 opacity-50"><CalendarCheck size={32} /></div>
                                <span>Ready to Generate</span>
                            </div>
                        )}
                    </div>

                    <Button onClick={generateQRCode} className="w-full">
                        <Download size={18} className="mr-2" />
                        Generate {qrMode === 'class' ? 'Class' : 'Student'} Code
                    </Button>
                </div>
            </div>

            {/* QR History Section */}
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h2 className="text-xl font-bold dark:text-white flex items-center gap-2">
                        <CalendarCheck className="text-brand-orange" size={24} />
                        Generation History
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by name or PIN..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-brand-orange outline-none dark:text-gray-200 w-full md:w-64"
                            />
                        </div>
                        <div className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-3 py-2">
                            <Filter size={18} className="text-gray-400" />
                            <select
                                value={filterCourse}
                                onChange={(e) => setFilterCourse(e.target.value)}
                                className="bg-transparent border-none outline-none text-sm dark:text-gray-200"
                            >
                                <option value="All">All Courses</option>
                                {courses.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {filteredQRs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredQRs.map((qr) => (
                            <div key={qr.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-brand-orange/30 transition-all group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${qr.type === 'class' ? 'bg-blue-100 text-blue-600' : 'bg-brand-orange/10 text-brand-orange'}`}>
                                        {qr.type} Mode
                                    </div>
                                    <button
                                        onClick={() => deleteGeneratedQR(qr.id)}
                                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                <div className="flex gap-4">
                                    <div className="p-2 bg-white rounded-lg border border-gray-100">
                                        <QRCodeCanvas value={qr.value} size={80} level={"M"} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        {qr.type === 'student' ? (
                                            <>
                                                <h3 className="font-bold text-gray-900 dark:text-white truncate">{qr.name}</h3>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">PIN: {qr.pin}</p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{qr.branch}</p>
                                            </>
                                        ) : (
                                            <>
                                                <h3 className="font-bold text-gray-900 dark:text-white truncate">{qr.course}</h3>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">Class Session</p>
                                            </>
                                        )}
                                        <p className="text-[10px] text-gray-400 mt-2">{qr.timestamp}</p>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-xs">
                                    <span className="text-gray-500 font-medium truncate max-w-[150px]">{qr.course}</span>
                                    <button
                                        onClick={() => setQrValue(qr.value)}
                                        className="text-brand-orange font-bold hover:underline"
                                    >
                                        Re-view
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 text-center border border-dashed border-gray-200 dark:border-gray-700">
                        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-300">
                            <Search size={32} />
                        </div>
                        <h3 className="text-lg font-bold dark:text-white mb-1">No QRs Found</h3>
                        <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AttendanceLeave;
