import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Download, Award, Eye, Calendar, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';

const CertificateWallet = () => {
    const { user } = useAuth();

    // Mock Certificates Data
    const certificates = [
        {
            id: 1,
            title: 'Java Full Stack Developer',
            date: '2025-12-15',
            issuer: 'TechWing Academy',
            score: '94%',
            color: 'from-orange-500 to-yellow-500'
        },
        {
            id: 2,
            title: 'AWS Concepts Basics',
            date: '2025-10-10',
            issuer: 'TechWing Academy',
            score: '98%',
            color: 'from-blue-500 to-cyan-500'
        }
    ];

    const generatePDF = (cert) => {
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });

        // Background
        doc.setFillColor(255, 253, 245); // Light cream background
        doc.rect(0, 0, 297, 210, 'F');

        // Border using Brand Colors (Orange)
        doc.setLineWidth(5);
        doc.setDrawColor(255, 118, 0); // #FF7600
        doc.rect(10, 10, 277, 190);

        // Header
        doc.setFont("helvetica", "bold");
        doc.setFontSize(40);
        doc.setTextColor(51, 51, 51);
        doc.text("CERTIFICATE OF COMPLETION", 148.5, 40, { align: "center" });

        // Subheader
        doc.setFontSize(16);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100, 100, 100);
        doc.text("This certifies that", 148.5, 60, { align: "center" });

        // Name
        doc.setFontSize(32);
        doc.setFont("times", "italic");
        doc.setTextColor(255, 118, 0); // Orange name
        doc.text(user?.name || "John Doe", 148.5, 80, { align: "center" });

        // Body Text
        doc.setFontSize(16);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(51, 51, 51);
        doc.text("has successfully completed the comprehensive training on", 148.5, 100, { align: "center" });

        // Course Title
        doc.setFontSize(28);
        doc.setFont("helvetica", "bold");
        doc.text(cert.title, 148.5, 120, { align: "center" });

        // Details
        doc.setFontSize(14);
        doc.text(`Completed on: ${cert.date}`, 148.5, 140, { align: "center" });
        doc.text(`Score Achieved: ${cert.score}`, 148.5, 150, { align: "center" });

        // Footer / Signatures
        doc.setLineWidth(1);
        doc.setDrawColor(200, 200, 200);

        doc.line(50, 170, 110, 170); // Sig line 1
        doc.text("Program Director", 80, 180, { align: "center" });

        doc.line(180, 170, 240, 170); // Sig line 2
        doc.text("Lead Instructor", 210, 180, { align: "center" });

        // Brand
        doc.setFontSize(10);
        doc.setTextColor(150, 150, 150);
        doc.text("TechWing Learning Management System", 148.5, 200, { align: "center" });

        doc.save(`${cert.title.replace(/\s+/g, '_')}_Certificate.pdf`);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold dark:text-white">My Certificates</h1>
                <p className="text-gray-500 dark:text-gray-400">View and download your earned credentials</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {certificates.map((cert) => (
                    <div key={cert.id} className="bg-white dark:bg-gray-800 rounded-3xl p-1 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all group">
                        <div className={`h-40 bg-gradient-to-r ${cert.color} rounded-t-[20px] relative overflow-hidden p-6 text-white flex flex-col justify-between`}>
                            {/* Decorative Circles */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mt-10 -mr-10 blur-xl"></div>

                            <div className="flex justify-between items-start z-10">
                                <Award className="w-10 h-10 bg-white/20 p-2 rounded-lg backdrop-blur-sm" />
                                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/30">
                                    VERIFIED
                                </span>
                            </div>
                            <div className="z-10">
                                <h3 className="text-2xl font-bold tracking-tight">{cert.title}</h3>
                                <p className="text-white/80 text-sm mt-1">{cert.issuer}</p>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6 text-sm text-gray-500 dark:text-gray-400">
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} />
                                    <span>{cert.date}</span>
                                </div>
                                <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium">
                                    <CheckCircle size={16} />
                                    <span>Score: {cert.score}</span>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Button
                                    className="flex-1"
                                    onClick={() => generatePDF(cert)}
                                    icon={Download}
                                >
                                    Download PDF
                                </Button>
                                {/* <button className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-500 dark:text-gray-400">
                                    <Eye size={20} />
                                </button> */}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Placeholder for Lock Certificate */}
                <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl p-8 flex flex-col items-center justify-center text-center opacity-70">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4 text-gray-400">
                        <Award size={32} />
                    </div>
                    <h3 className="text-lg font-bold dark:text-white mb-2">Completion Certificate</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-6">
                        Complete your current course "UI/UX Design Masterclass" to unlock this certificate.
                    </p>
                    <div className="w-full max-w-xs bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                        <div className="w-[45%] h-full bg-gray-300 dark:bg-gray-600"></div>
                    </div>
                    <span className="text-xs font-bold text-gray-400 mt-2">45% Complete</span>
                </div>
            </div>
        </div>
    );
};

export default CertificateWallet;
