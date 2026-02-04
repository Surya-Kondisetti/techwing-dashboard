import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { FileText, Download, Plus, Trash2, Save } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ResumeBuilder = () => {
    const { user } = useAuth();

    // Initial State with some pre-filled data from Auth
    const [resumeData, setResumeData] = useState({
        fullName: user?.name || '',
        email: user?.email || '',
        phone: '',
        linkedin: '',
        summary: 'Motivated Full Stack Developer with a passion for building scalable web applications. Certified in Java Full Stack and AWS.',
        education: [
            { id: 1, degree: 'B.Tech Computer Science', school: 'Tech University', year: '2020-2024' }
        ],
        skills: ['Java', 'React', 'Spring Boot', 'MySQL', 'AWS'],
        projects: [
            { id: 1, title: 'E-Commerce App', description: 'Built a full-stack shopping app using React and Spring Boot.' }
        ]
    });

    const handleChange = (field, value) => {
        setResumeData(prev => ({ ...prev, [field]: value }));
    };

    const addEducation = () => {
        setResumeData(prev => ({
            ...prev,
            education: [...prev.education, { id: Date.now(), degree: '', school: '', year: '' }]
        }));
    };

    const removeEducation = (id) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.filter(edu => edu.id !== id)
        }));
    };

    const updateEducation = (id, field, value) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
        }));
    };

    const generateResumePDF = () => {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(26);
        doc.setFont("helvetica", "bold");
        doc.text(resumeData.fullName.toUpperCase(), 20, 20);

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100);
        doc.text(`${resumeData.email} | ${resumeData.phone} | ${resumeData.linkedin}`, 20, 30);

        doc.setLineWidth(0.5);
        doc.line(20, 35, 190, 35);

        let yPos = 45;

        // Summary
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0);
        doc.text("PROFESSIONAL SUMMARY", 20, yPos);
        yPos += 7;
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        const splitSummary = doc.splitTextToSize(resumeData.summary, 170);
        doc.text(splitSummary, 20, yPos);
        yPos += (splitSummary.length * 5) + 5;

        // Skills
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("TECHNICAL SKILLS", 20, yPos);
        yPos += 7;
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text(resumeData.skills.join(" • "), 20, yPos);
        yPos += 15;

        // Projects
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("PROJECTS", 20, yPos);
        yPos += 7;

        resumeData.projects.forEach(proj => {
            doc.setFontSize(11);
            doc.setFont("helvetica", "bold");
            doc.text(proj.title, 20, yPos);
            yPos += 5;

            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            const splitDesc = doc.splitTextToSize(proj.description, 170);
            doc.text(splitDesc, 20, yPos);
            yPos += (splitDesc.length * 5) + 3;
        });
        yPos += 5;

        // Education
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("EDUCATION", 20, yPos);
        yPos += 7;

        resumeData.education.forEach(edu => {
            doc.setFontSize(11);
            doc.setFont("helvetica", "bold");
            doc.text(edu.degree, 20, yPos);

            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            doc.text(`${edu.school} (${edu.year})`, 20, yPos + 5);
            yPos += 15;
        });

        doc.save(`${resumeData.fullName.replace(/\s+/g, '_')}_Resume.pdf`);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white">Resume Builder</h1>
                    <p className="text-gray-500 dark:text-gray-400">Create a professional resume in minutes.</p>
                </div>
                <Button onClick={generateResumePDF} icon={Download}>Download PDF</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Form Section */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <h2 className="text-lg font-bold dark:text-white mb-4 border-b pb-2 dark:border-gray-700">Personal Info</h2>
                        <div className="space-y-4">
                            <Input label="Full Name" value={resumeData.fullName} onChange={e => handleChange('fullName', e.target.value)} />
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="Email" value={resumeData.email} onChange={e => handleChange('email', e.target.value)} />
                                <Input label="Phone" placeholder="+91 98765 43210" value={resumeData.phone} onChange={e => handleChange('phone', e.target.value)} />
                            </div>
                            <Input label="LinkedIn URL" placeholder="linkedin.com/in/..." value={resumeData.linkedin} onChange={e => handleChange('linkedin', e.target.value)} />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Professional Summary</label>
                                <textarea
                                    className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none transition-all h-24 resize-none"
                                    value={resumeData.summary}
                                    onChange={e => handleChange('summary', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="flex justify-between items-center mb-4 border-b pb-2 dark:border-gray-700">
                            <h2 className="text-lg font-bold dark:text-white">Education</h2>
                            <button onClick={addEducation} className="text-brand-orange hover:bg-brand-orange/10 p-2 rounded-lg transition-colors"><Plus size={18} /></button>
                        </div>
                        <div className="space-y-6">
                            {resumeData.education.map((edu) => (
                                <div key={edu.id} className="relative group bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl">
                                    <button onClick={() => removeEducation(edu.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
                                    <div className="space-y-3">
                                        <Input label="Degree" placeholder="B.Tech Computer Science" value={edu.degree} onChange={e => updateEducation(edu.id, 'degree', e.target.value)} />
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input label="School/University" placeholder="Tech University" value={edu.school} onChange={e => updateEducation(edu.id, 'school', e.target.value)} />
                                            <Input label="Year" placeholder="2020-2024" value={edu.year} onChange={e => updateEducation(edu.id, 'year', e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Preview / Skills Section */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <h2 className="text-lg font-bold dark:text-white mb-4 border-b pb-2 dark:border-gray-700">Skills (Comma Separated)</h2>
                        <textarea
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none transition-all h-24 resize-none"
                            value={resumeData.skills.join(', ')}
                            onChange={e => handleChange('skills', e.target.value.split(',').map(s => s.trim()))}
                            placeholder="Java, React, SQL..."
                        />
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 min-h-[500px] flex flex-col items-center justify-center text-center opacity-80">
                        <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4 text-gray-400">
                            <FileText size={40} />
                        </div>
                        <h3 className="text-xl font-bold dark:text-white mb-2">Live Preview Generated in PDF</h3>
                        <p className="text-gray-500 max-w-sm">
                            The PDF will be generated with a clean, ATS-friendly professional layout based on the data you enter here.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
