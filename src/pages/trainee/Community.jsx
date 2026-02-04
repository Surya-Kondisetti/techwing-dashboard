import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MessageSquare, Heart, Share2, Users, Calendar, Award, Send, Info } from 'lucide-react';
import Button from '../../components/ui/Button';

const Community = () => {
    const { user } = useAuth();
    const [posts, setPosts] = useState([
        {
            id: 1,
            author: "Rajesh Kumar",
            role: "React Mentor",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
            content: "Check out this amazing resource on React Server Components! It's a game changer for performance. 🚀",
            likes: 24,
            comments: 5,
            time: "2h ago",
            isLiked: false
        },
        {
            id: 2,
            author: "Priya Sharma",
            role: "Java Trainee",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
            content: "Just cleared my technical interview for the Mock Review! Thanks everyone for the support and the ChatBuddy tips. 😊",
            likes: 42,
            comments: 12,
            time: "5h ago",
            isLiked: true
        }
    ]);

    const upcomingEvents = [
        { title: "Hackathon 2024", date: "Feb 15", type: "Competition" },
        { title: "Mock Interview Week", date: "Feb 20", type: "Training" },
        { title: "Guest Lecture: AI Trends", date: "Feb 22", type: "Webinar" }
    ];

    const toggleLike = (id) => {
        setPosts(posts.map(p => p.id === id ? { ...p, likes: p.isLiked ? p.likes - 1 : p.likes + 1, isLiked: !p.isLiked } : p));
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8 pb-12">
            {/* Feed Section */}
            <div className="flex-1 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-black dark:text-white tracking-tight">Community <span className="text-brand-orange">Pulse</span></h1>
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-400 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-full border dark:border-gray-700">
                        <Users size={14} /> 1,240 Online
                    </div>
                </div>

                {/* Create Post */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex gap-4">
                        <img src={user?.avatar} className="w-12 h-12 rounded-2xl" alt="" />
                        <div className="flex-1">
                            <textarea
                                className="w-full bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-4 border-none outline-none focus:ring-2 focus:ring-brand-orange/30 text-sm dark:text-white resize-none"
                                placeholder={`What's on your mind, ${user?.name?.split(' ')[0]}?`}
                                rows="3"
                            ></textarea>
                            <div className="flex justify-between items-center mt-4">
                                <div className="flex gap-2">
                                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors text-gray-500"><Award size={20} /></button>
                                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors text-gray-500"><Calendar size={20} /></button>
                                </div>
                                <Button className="!rounded-full px-6" icon={Send}>Post</Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Posts Feed */}
                <div className="space-y-6">
                    {posts.map(post => (
                        <div key={post.id} className="bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-700 space-y-4">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <img src={post.avatar} className="w-10 h-10 rounded-full" alt="" />
                                    <div>
                                        <h4 className="font-bold dark:text-white text-sm">{post.author}</h4>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase">{post.role} • {post.time}</p>
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm dark:text-gray-300 leading-relaxed font-medium">
                                {post.content}
                            </p>
                            <div className="flex items-center gap-6 pt-4 border-t dark:border-gray-700">
                                <button
                                    onClick={() => toggleLike(post.id)}
                                    className={`flex items-center gap-2 text-xs font-bold transition-colors ${post.isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                                >
                                    <Heart size={18} fill={post.isLiked ? 'currentColor' : 'none'} /> {post.likes}
                                </button>
                                <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-brand-orange transition-colors">
                                    <MessageSquare size={18} /> {post.comments}
                                </button>
                                <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-blue-500 transition-colors ml-auto">
                                    <Share2 size={18} /> Share
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Community Sidebar */}
            <div className="w-full lg:w-80 space-y-6">
                {/* Upcoming Events */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold dark:text-white mb-6 flex items-center gap-2">
                        <Calendar className="text-brand-orange" size={20} /> Upcoming Events
                    </h3>
                    <div className="space-y-4">
                        {upcomingEvents.map((event, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gray-50 dark:bg-gray-900 rounded-xl flex flex-col items-center justify-center border dark:border-gray-700">
                                        <span className="text-[10px] font-bold text-brand-orange uppercase">{event.date.split(' ')[0]}</span>
                                        <span className="text-sm font-black dark:text-white leading-none">{event.date.split(' ')[1]}</span>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold dark:text-white group-hover:text-brand-orange transition-colors">{event.title}</h4>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase">{event.type}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-2 text-xs font-bold text-gray-400 hover:text-brand-orange transition-colors">View Full Calendar</button>
                </div>

                {/* Top Contributors */}
                <div className="bg-brand-orange/5 p-6 rounded-[2.5rem] border border-brand-orange/10">
                    <h3 className="font-bold text-brand-orange mb-4 flex items-center gap-2 text-sm uppercase tracking-widest">
                        <Award size={18} /> Leaderboard
                    </h3>
                    <div className="space-y-3">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <span className="text-xs font-black text-brand-orange/40">#0{i + 1}</span>
                                <div className="w-8 h-8 rounded-full bg-gray-200" />
                                <div className="flex-1">
                                    <div className="h-2 bg-gray-200 rounded w-2/3 mb-1" />
                                    <div className="h-1 bg-gray-100 rounded w-1/3" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl flex gap-3">
                    <Info className="text-blue-500 shrink-0" size={18} />
                    <p className="text-[10px] text-blue-600 dark:text-blue-400 font-medium">Community guidelines are active. Stay helpful and respectful to your peers.</p>
                </div>
            </div>
        </div>
    );
};

export default Community;
