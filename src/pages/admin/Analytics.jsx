import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
import { useData } from '../../context/DataContext';

const Analytics = () => {
    const { users, mockInterviews, courses, isLoading } = useData();

    if (isLoading) return <div className="p-8 text-center dark:text-gray-400">Loading Analytics...</div>;

    // 1. Course Enrollment Distribution (Real Data)
    const enrollmentData = courses.map(course => {
        const count = users.filter(u => u.enrolledCourse === course.title).length;
        return { name: course.title.split(' ')[0], value: count || course.students }; // fallback to mock if 0
    });

    // 2. Mock Interview Performance (Real Data)
    // Grouping by type (Technical, HR, etc.)
    const types = ['Technical', 'HR', 'MR', 'Final'];
    const interviewPerformance = types.map(type => {
        const typeInterviews = mockInterviews.filter(i => i.type === type);
        const avg = typeInterviews.length > 0
            ? (typeInterviews.reduce((acc, curr) => acc + parseFloat(curr.score), 0) / typeInterviews.length).toFixed(1)
            : 0;
        return { name: type, avg: parseFloat(avg) };
    });

    // 3. Status Distribution (Cleared vs Needs Work vs Retake)
    const cleared = mockInterviews.filter(i => parseFloat(i.score) >= 7).length;
    const needsWork = mockInterviews.filter(i => parseFloat(i.score) >= 5 && parseFloat(i.score) < 7).length;
    const retake = mockInterviews.filter(i => parseFloat(i.score) < 5).length;

    const statusData = [
        { name: 'Cleared', value: cleared },
        { name: 'Needs Work', value: needsWork },
        { name: 'Retake', value: retake }
    ];

    const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#6366F1'];
    const STATUS_COLORS = ['#10B981', '#F59E0B', '#EF4444'];

    return (
        <div className="space-y-8 pb-12">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-black dark:text-white tracking-tight">Analytics <span className="text-brand-orange">Insights</span></h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Real-time performance tracking across all batches</p>
                </div>
                <div className="hidden md:block bg-white dark:bg-gray-800 px-4 py-2 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                    <span className="text-xs font-bold text-gray-400 uppercase">Total Interviews Conducted</span>
                    <p className="text-2xl font-bold dark:text-white">{mockInterviews.length}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Interview Performance Bar Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-bold dark:text-white">Mock Interview Avg Scores</h2>
                        <div className="flex gap-2">
                            <span className="w-3 h-3 rounded-full bg-brand-orange"></span>
                            <span className="text-xs font-medium text-gray-500 uppercase">Industry Std: 6.5</span>
                        </div>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={interviewPerformance}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" opacity={0.5} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} domain={[0, 10]} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255, 118, 0, 0.05)' }}
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', background: '#1F2937', color: '#fff' }}
                                />
                                <Bar dataKey="avg" fill="#FF7600" radius={[10, 10, 0, 0]} barSize={50} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Status distribution Pie Chart */}
                <div className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center">
                    <h2 className="text-xl font-bold dark:text-white mb-8 self-start">Interview Readiness</h2>
                    <div className="h-64 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={STATUS_COLORS[index % STATUS_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-black dark:text-white">{mockInterviews.length > 0 ? (cleared / mockInterviews.length * 100).toFixed(0) : 0}%</span>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Cleared Rate</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 w-full mt-6">
                        {statusData.map((s, i) => (
                            <div key={i} className="text-center">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-1">{s.name}</p>
                                <p className="text-sm font-bold dark:text-white" style={{ color: STATUS_COLORS[i] }}>{s.value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Enrollment Distribution */}
                <div className="lg:col-span-3 bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-700">
                    <h2 className="text-xl font-bold dark:text-white mb-8">Course Wise Enrollment</h2>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={enrollmentData}>
                                <defs>
                                    <linearGradient id="colorEnroll" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" opacity={0.5} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                                <Tooltip />
                                <Area type="monotone" dataKey="value" stroke="#3B82F6" fillOpacity={1} fill="url(#colorEnroll)" strokeWidth={4} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
