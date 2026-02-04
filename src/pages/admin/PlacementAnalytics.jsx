import React from 'react';
import { useData } from '../../context/DataContext';
import { TrendingUp, Users, Briefcase, DollarSign, BarChart3, Globe, Award, Target, PieChart as PieChartIcon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { motion } from 'framer-motion';

const PlacementAnalytics = () => {
    const { placements } = useData();

    // Mock calculations for trends
    const salaryData = [
        { month: 'Jan', avg: 4.5, max: 12 },
        { month: 'Feb', avg: 5.2, max: 15 },
        { month: 'Mar', avg: 4.8, max: 10 },
        { month: 'Apr', avg: 6.1, max: 18 },
        { month: 'May', avg: 5.9, max: 22 },
        { month: 'Jun', avg: 7.2, max: 25 },
    ];

    const companyDistribution = [
        { name: 'Google', value: 12 },
        { name: 'Amazon', value: 8 },
        { name: 'Meta', value: 5 },
        { name: 'Microsoft', value: 10 },
        { name: 'TCS/Infosys', value: 45 },
        { name: 'Startups', value: 20 },
    ];

    const COLORS = ['#FF7600', '#3B82F6', '#10B981', '#F59E0B', '#6366F1', '#EC4899'];

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <TrendingUp className="text-brand-orange" size={32} />
                        Placement Intelligence
                    </h1>
                    <p className="text-gray-400 mt-1">Advanced metrics tracking career outcomes and hiring trends</p>
                </div>
                <div className="flex gap-4">
                    <div className="glass-card px-6 py-4 rounded-2xl border border-white/5 bg-brand-orange/10">
                        <p className="text-[10px] font-black text-brand-orange uppercase tracking-widest leading-tight">Average Package</p>
                        <h4 className="text-xl font-black text-white leading-tight">8.4 LPA</h4>
                    </div>
                    <div className="glass-card px-6 py-4 rounded-2xl border border-white/5 bg-blue-500/10">
                        <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest leading-tight">Highest Package</p>
                        <h4 className="text-xl font-black text-white leading-tight">42.0 LPA</h4>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Salary Growth Chart */}
                <div className="lg:col-span-2 glass-card p-10 rounded-[3rem] border border-white/5 bg-white/[0.02]">
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-xl font-black text-white uppercase tracking-tight">Salary Trends (LPA)</h2>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-brand-orange" /><span className="text-[9px] font-bold text-gray-500 uppercase">Average</span></div>
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /><span className="text-[9px] font-bold text-gray-500 uppercase">Max</span></div>
                        </div>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salaryData}>
                                <defs>
                                    <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#FF7600" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#FF7600" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#4b5563', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#4b5563', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '16px' }}
                                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                                />
                                <Area type="monotone" dataKey="avg" stroke="#FF7600" fillOpacity={1} fill="url(#colorAvg)" strokeWidth={4} />
                                <Area type="monotone" dataKey="max" stroke="#3B82F6" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Logistics / Distribution */}
                <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-white/[0.02] flex flex-col items-center">
                    <h2 className="text-xl font-black text-white uppercase tracking-tight mb-10 self-start">Hiring Partners</h2>
                    <div className="h-64 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={companyDistribution}
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {companyDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-black text-white">100+</span>
                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Partners</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 w-full mt-8">
                        {companyDistribution.slice(0, 4).map((c, i) => (
                            <div key={i} className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                    <span className="text-[10px] font-black text-white uppercase truncate">{c.name}</span>
                                </div>
                                <span className="text-[10px] font-bold text-gray-600 pl-3">{c.value}% hire rate</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <MiniStat icon={Briefcase} label="Active Openings" value="42" color="blue" />
                <MiniStat icon={Users} label="Student Eligible" value="184" color="orange" />
                <MiniStat icon={Target} label="Placement Rate" value="94.2%" color="green" />
                <MiniStat icon={Award} label="Top Tier Roles" value="12" color="indigo" />
            </div>

            <div className="glass-card p-10 rounded-[4rem] border border-white/5 bg-gradient-to-br from-brand-orange/5 to-transparent">
                <div className="flex flex-col md:flex-row items-center gap-10">
                    <div className="w-48 h-48 rounded-full border-8 border-white/5 flex items-center justify-center relative bg-black/20">
                        <div className="text-center">
                            <h3 className="text-4xl font-black text-white">10/10</h3>
                            <p className="text-[10px] font-black text-gray-500 uppercase">Batch Clarity</p>
                        </div>
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                            className="absolute inset-0 border-t-8 border-brand-orange rounded-full"
                        />
                    </div>
                    <div className="flex-1 space-y-4">
                        <h3 className="text-2xl font-black text-white uppercase tracking-tight">Outcome Prediction</h3>
                        <p className="text-sm text-gray-400 font-medium leading-relaxed">Based on current mock interview scores and project submissions, our AI predicts a <span className="text-green-500 font-bold">92% placement success rate</span> for the upcoming MERN Stack batch.</p>
                        <div className="flex gap-4 pt-4">
                            <span className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase"><Globe size={14} /> Global Visibility</span>
                            <span className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase"><Target size={14} /> Skill Mapping</span>
                        </div>
                    </div>
                    <Button className="bg-brand-orange px-10 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-glow shadow-brand-orange/20">
                        Generate Report
                    </Button>
                </div>
            </div>
        </div>
    );
};

const MiniStat = ({ icon: Icon, label, value, color }) => (
    <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 group hover:border-white/10 transition-all">
        <div className={`p-3 rounded-2xl bg-white/5 w-fit mb-6 text-${color}-500 transform group-hover:scale-110 transition-transform`}>
            <Icon size={20} />
        </div>
        <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mb-1">{label}</p>
        <h4 className="text-2xl font-black text-white">{value}</h4>
    </div>
);

export default PlacementAnalytics;
