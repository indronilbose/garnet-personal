"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
    Database,
    Wrench,
    Building2,
    Users,
    TrendingUp,
    GraduationCap,
    Phone,
    MessageSquare,
    Download,
    X,
    FileText,
    Package,
    Briefcase,
    Factory
} from "lucide-react";
import Container from "../Container/Container";

interface Solution {
    icon: React.ReactNode;
    iconBg: string;
    title: string;
    subtitle: string;
    description: string;
    pdfUrl: string;
}

const solutions: Solution[] = [

    {
        icon: <Briefcase className="w-6 h-6 text-white" />,
        iconBg: "bg-slate-600",
        title: "Company Profile & Capabilities",
        subtitle: "Assimilate Technologies Pvt Ltd",
        description: "An in-depth look at our capabilities, global presence, and commitment to delivering world-class IT solutions.",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/Assimilate+Technologies+Pvt+Ltd+(2).pdf",
    },


    {
        icon: <Phone className="w-6 h-6 text-white" />,
        iconBg: "bg-red-600",
        title: "OPS – An AI Calling Agent",
        subtitle: "Autonomous Voice AI for Business Conversations.",
        description: "AI-powered calling agent that handles inbound and outbound calls, follow-ups.",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/callopspdf+1.pdf",
    },
    {
        icon: <MessageSquare className="w-6 h-6 text-white" />,
        iconBg: "bg-cyan-600",
        title: "CXO Nexus – AI-Based Real-Time Dashboard",
        subtitle: "Ask. Know. Decide. Instantly.",
        description: "A voice- and chat-enabled AI dashboard that delivers real-time business insights to CXOs using natural language queries.",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/cxo-nexuspdf.pdf",
    },


    {
        icon: <Database className="w-6 h-6 text-white" />,
        iconBg: "bg-blue-600",
        title: "ERP Solution",
        subtitle: "One Platform. Total Business Control.",
        description: "An integrated ERP system that unifies finance, operations, inventory, production, and compliance into a single, real-time source of truth.",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/ERP+PPT+3.pdf",
    },
    {
        icon: <Wrench className="w-6 h-6 text-white" />,
        iconBg: "bg-indigo-600",
        title: "Asset Management",
        subtitle: "Maximize Asset Value. Minimize Downtime.",
        description: "A centralized system to track, monitor, and optimize assets across their entire lifecycle with real-time visibility and predictive insights.",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/AT-asset_manegment_system+PPT+1.pdf",
    },
    {
        icon: <Building2 className="w-6 h-6 text-white" />,
        iconBg: "bg-emerald-600",
        title: "Hospital ERP",
        subtitle: "Digitizing Healthcare Operations End-to-End.",
        description: "A comprehensive hospital management system covering clinical, administrative, financial, and patient workflows on a unified digital platform.",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/Assimilate+Technologies-hospital_manegment.pdf",
    },
    {
        icon: <Users className="w-6 h-6 text-white" />,
        iconBg: "bg-purple-600",
        title: "HRMS Software",
        subtitle: "Empowering People. Automating HR.",
        description: "A complete HR management solution for recruitment, payroll, attendance, performance, and employee lifecycle automation.",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/AT-HRMS++PPT+2.pdf",
    },
    {
        icon: <TrendingUp className="w-6 h-6 text-white" />,
        iconBg: "bg-green-600",
        title: "CRM for Sales",
        subtitle: "Turn Leads into Revenue, Faster.way to Grow Your Sales.",
        description: "A sales-focused CRM that centralizes leads, automates follow-ups, tracks pipelines, and provides real-time sales performance insights.   ",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/CRM+PPT+3.pdf",
    },
    {
        icon: <GraduationCap className="w-6 h-6 text-white" />,
        iconBg: "bg-orange-600",
        title: "TakeIN LMS System",
        subtitle: "Learning That Scales with Your Organization.",
        description: "A modern learning management system for training, certification, compliance, and performance tracking across teams and partners.",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/TAKEIN+PPT+2.pdf",
    },


    {
        icon: <Factory className="w-6 h-6 text-white" />,
        iconBg: "bg-indigo-600",
        title: "Manufacturing ERP",
        subtitle: "Smart Manufacturing. Simplified Operations.",
    description: "An end-to-end Manufacturing ERP for automated production and real-time business control.",


        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/Manufacturing_ERp+Features+PPT+(wecompress.com).pdf",
    },


    {
        icon: <Package className="w-6 h-6 text-white" />,
        iconBg: "bg-teal-600",
        title: "Inventory Management",
        subtitle: "Smart Inventory. Smarter Business Decisions.",
        description: "Track stock, manage orders, and optimize warehouse operations with our advanced inventory management system.",
        pdfUrl: "https://assimilate-website.s3.ap-south-1.amazonaws.com/expo-docs/AT-Inventory+manegment+PPT+2.pdf",
    },

];

export default function SolutionsCards() {
    const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
    const [selectedTitle, setSelectedTitle] = useState<string>("");

    const handleDownload = (pdfUrl: string, title: string) => {
        const link = document.createElement('a');
        link.href = pdfUrl;
        link.download = `${title.replace(/\s+/g, '_')}.pdf`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handlePreview = (pdfUrl: string, title: string) => {
        setSelectedPdf(pdfUrl);
        setSelectedTitle(title);
    };

    return (
        <section className="bg-gray-900 py-16 md:py-20">
            <Container className="px-6 md:px-14">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Our Solutions
                    </h2>
                    <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                        Comprehensive digital solutions designed to transform your business operations and drive growth
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-8">
                    {solutions.map((solution, index) => (
                        <div
                            key={index}
                            className="bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 flex flex-col items-start border border-gray-700 w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)] max-w-sm group hover:border-gray-600"
                        >
                            <div className="flex items-start space-x-4 mb-4 w-full">
                                <div className={`p-3 rounded-lg ${solution.iconBg} shrink-0`}>
                                    {solution.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-white mb-1">
                                        {solution.title}
                                    </h3>
                                    <p className="text-sm font-medium text-blue-400">
                                        {solution.subtitle}
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm text-gray-400 leading-relaxed mb-4">
                                {solution.description}
                            </p>


                            <div
                                className="w-full h-48 mt-2 mb-4 rounded-lg bg-gray-700 border border-gray-600 overflow-hidden relative cursor-pointer transition-all duration-300 hover:border-blue-500 group"
                                onClick={() => handlePreview(solution.pdfUrl, solution.title)}
                            >

                                <iframe
                                    src={`${solution.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                                    className="w-[calc(100%+20px)] h-[calc(100%+20px)] pointer-events-none scale-100 group-hover:scale-105 transition-transform duration-500"
                                    title={`${solution.title} Preview`}
                                    scrolling="no"
                                />


                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                                    <div className="flex items-center gap-2 text-white font-semibold bg-black/50 px-4 py-2 rounded-lg backdrop-blur-sm">
                                        <FileText className="w-4 h-4" />
                                        <span className="text-sm">Click to Preview PDF</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => handleDownload(solution.pdfUrl, solution.title)}
                                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 group-hover:shadow-lg"
                            >
                                <Download className="w-4 h-4" />
                                Download Brochure
                            </button>
                        </div>
                    ))}
                </div>
            </Container>


            {selectedPdf && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                    onClick={() => setSelectedPdf(null)}
                >
                    <div className="relative w-full max-w-7xl h-full max-h-[95vh] flex flex-col">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-4 px-4">
                            <h3 className="text-xl font-bold text-white">{selectedTitle}</h3>
                            <button
                                className="text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedPdf(null);
                                }}
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>


                        <div
                            className="relative w-full h-full bg-white rounded-lg overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <iframe
                                src={selectedPdf}
                                className="w-full h-full"
                                title={`${selectedTitle} Full Preview`}
                            />
                        </div>


                        <div className="mt-4 flex justify-center">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDownload(selectedPdf, selectedTitle);
                                }}
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                            >
                                <Download className="w-5 h-5" />
                                Download {selectedTitle}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
