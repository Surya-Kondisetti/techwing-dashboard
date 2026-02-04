import React from 'react';
import { HelpCircle, Book, MessageCircle, Video, ArrowRight, ExternalLink } from 'lucide-react';
import Button from '../../components/ui/Button';

const AdminHelp = () => {
    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <HelpCircle className="text-brand-orange" size={32} />
                        Admin Help Desk
                    </h1>
                    <p className="text-gray-400 mt-1">Resources and guides to master the TechWing Command Center</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <GuideCard
                    icon={Book}
                    title="User Manual"
                    desc="Comprehensive documentation on managing trainees, mentors and courses."
                />
                <GuideCard
                    icon={Video}
                    title="Video Tutorials"
                    desc="Step-by-step video guides on bulk operations and financial management."
                />
                <GuideCard
                    icon={MessageCircle}
                    title="Developer Support"
                    desc="Direct line to our engineering team for integration assistance."
                />
            </div>

            <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-white/[0.02]">
                <h2 className="text-xl font-black text-white mb-8 uppercase tracking-tight">Frequently Asked Questions</h2>
                <div className="space-y-6">
                    <FAQItem
                        q="How do I revert a bulk import?"
                        a="Go to the Audit Logs, find the import action, and use the 'Rollback' button if available, or manually delete the batch via Trainee Management."
                    />
                    <FAQItem
                        q="Can I customize individual trainee permissions?"
                        a="Currently, permissions are group-based (Trainee/Mentor). Individual overrides are planned for the next major release."
                    />
                    <FAQItem
                        q="Where are the database backups stored?"
                        a="Backups are automatically encrypted and stored in our secure AWS S3 bucket. You can trigger a manual snapshot from the Command Center."
                    />
                </div>
            </div>

            <div className="glass-card p-10 rounded-[4rem] border border-white/5 bg-brand-orange/10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                        <ExternalLink size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-white">Knowledge Base</h3>
                        <p className="text-sm text-gray-500 font-medium">Access our external portal for deep-dive technical articles.</p>
                    </div>
                </div>
                <Button className="bg-white text-black hover:bg-brand-orange hover:text-white px-10 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                    Visit Portal
                </Button>
            </div>
        </div>
    );
};

const GuideCard = ({ icon: Icon, title, desc }) => (
    <div className="glass-card p-10 rounded-[3rem] border border-white/5 hover:border-brand-orange/30 transition-all group">
        <div className="p-4 rounded-2xl bg-white/5 w-fit mb-6 text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all">
            <Icon size={24} />
        </div>
        <h3 className="text-lg font-black text-white mb-2">{title}</h3>
        <p className="text-xs text-gray-500 font-medium leading-relaxed mb-6">{desc}</p>
        <button className="flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-widest hover:text-brand-orange transition-colors">
            Learn More <ArrowRight size={14} />
        </button>
    </div>
);

const FAQItem = ({ q, a }) => (
    <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/[0.08] transition-all">
        <h4 className="text-sm font-black text-brand-orange mb-2 uppercase tracking-tight">Q: {q}</h4>
        <p className="text-sm text-gray-400 font-medium leading-relaxed">{a}</p>
    </div>
);

export default AdminHelp;
