"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PieChart, Package, Users, Briefcase, X, Landmark, Factory, ClipboardCheck, Wrench } from "lucide-react";
import Container from "../Container/Container";

import salesMockup from "../../../public/erp-manufacturing/sales-crm-mockup.webp";
import inventoryMockup from "../../../public/erp-manufacturing/inventory-mockup.webp";
import financeMockup from "../../../public/erp-manufacturing/Manufacturing.webp";
import hrMockup from "../../../public/erp-manufacturing/hr.webp";
import projectMockup from "../../../public/erp-manufacturing/project-mockup.webp";
import qualityMockup from "../../../public/erp-manufacturing/production.webp";
import assetMockup from "../../../public/erp-manufacturing/asset-mockup.webp";
import account from "../../../public/erp-manufacturing/account-mockup.webp";
const features = [
    {
        icon: <Landmark className="w-6 h-6 text-white" />,
        iconBg: "bg-emerald-500",
        title: "Accounting & Financial Management",
        description: "Real-time accounting with automated postings, AP/AR, taxation, and audit-ready financial reports.",
        mockup: account,
        mockupAlt: "Accounting & Financial Management Dashboard"
    },
    {
        icon: <PieChart className="w-6 h-6 text-white" />,
        iconBg: "bg-green-500",
        title: "Sales & CRM Management",
        description: "Manage leads, sales orders, invoicing, and customers in one system with smart, real-time actionable sales insights.",
        mockup: salesMockup,
        mockupAlt: "Sales & CRM Dashboard"
    },
    {
        icon: <Package className="w-6 h-6 text-white" />,
        iconBg: "bg-blue-500",
        title: "Purchasing & Procurement Automation ",
        description: "Automate procurement with RFQs, purchase orders, invoice matching, and cost tracking.",
        mockup: inventoryMockup,
        mockupAlt: "Purchasing & Procurement Automation Dashboard"
    },
    {
        icon: <Factory className="w-6 h-6 text-white" />,
        iconBg: "bg-orange-500",
        title: "Manufacturing & Production Management",
        description: "Plan and track production using BOMs, work orders, WIP, and production analytics",
        mockup: financeMockup,
        mockupAlt: "Manufacturing & Production Management Dashboard"
    },
    {
        icon: <Users className="w-6 h-6 text-white" />,
        iconBg: "bg-purple-500",
        title: "Human Resources (HR) & Payroll",
        description: "Simplify attendance, payroll, compliance, and employee lifecycle management.",
        mockup: hrMockup,
        mockupAlt: "HR & Payroll Dashboard"
    },
    {
        icon: <Briefcase className="w-6 h-6 text-white" />,
        iconBg: "bg-red-500",
        title: "Project Management System",
        description: "Track tasks, milestones, billing, and project costs for on-time delivery.",
        mockup: projectMockup,
        mockupAlt: "Project Management Dashboard"
    },
    {
        icon: <ClipboardCheck className="w-6 h-6 text-white" />,
        iconBg: "bg-teal-500",
        title: "Quality Management System (QMS) ",
        description: "Ensure quality with inspections, non-conformance tracking, and audit trails.",
        mockup: qualityMockup,
        mockupAlt: "Quality Management System (QMS)"
    },
    {
        icon: <Wrench className="w-6 h-6 text-white" />,
        iconBg: "bg-indigo-500",
        title: "Asset Management System",
        description: "Control assets from acquisition to maintenance with performance tracking.",
        mockup: assetMockup,
        mockupAlt: "Asset Management Dashboard"
    }
];

export default function ErpUnifiedPlatform() {
    const [selectedImage, setSelectedImage] = React.useState<any>(null);

    return (
        <section id="unified-platform" className="bg-gray-900 py-16 md:py-6 relative transition-colors duration-300">
            <Container className="px-6 md:px-14">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        One Integrated ERP Platform to Run Your Entire Business
                    </h2>
                    <p className="text-xl font-medium text-blue-400 mb-6">
                        Automate operations. Gain real-time visibility. Scale with confidence.
                    </p>
                    <p className="text-lg text-gray-300 leading-relaxed mb-4">
                        Our integrated ERP unifies finance, sales, manufacturing, HR, projects, quality, and assets on one platform. Eliminate silos, improve control, and drive faster business growth.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto mb-16" >
                    <h3 className="text-2xl font-bold text-white mb-6 text-center">What Our ERP Delivers</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            "Single source of truth across departments",
                            "Reduced operational costs and manual effort",
                            "Faster, data-driven decision-making",
                            "Scalable for growing and complex organizations",
                            "Customizable workflows and automation"
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center space-x-3 bg-gray-800 p-3 rounded-lg border border-gray-700 shadow-sm transition-colors duration-300">
                                <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                                <span className="text-gray-300 font-medium">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mb-10">
                    <h3 className="text-2xl md:text-3xl font-bold text-white">Core ERP Capabilities</h3>
                </div>

                <div className="flex flex-wrap justify-center gap-8 mb-16">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col items-start border border-gray-700 w-full md:w-[calc(50%-2rem)] lg:w-[calc(33.33%-2rem)] max-w-sm group cursor-pointer transition-colors duration-300"
                            onClick={() => setSelectedImage(feature.mockup)}
                        >
                            <div className="flex items-start space-x-4 mb-4">
                                <div className={`p-3 rounded-lg ${feature.iconBg} shrink-0`}>
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                                    <p className="text-sm text-gray-400 leading-snug">{feature.description}</p>
                                </div>
                            </div>

                            <div className="w-full h-40 mt-4 rounded-lg bg-gray-700 border border-gray-600 overflow-hidden relative transition-colors duration-300">
                                <Image
                                    src={feature.mockup}
                                    alt={feature.mockupAlt}
                                    fill
                                    className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            </div>
                        </div>
                    ))}
                </div>

            </Container>

            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-10"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative w-full max-w-6xl h-full max-h-[90vh] flex items-center justify-center">
                        <button
                            className="absolute top-4 right-4 md:-top-10 md:-right-10 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors z-50"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImage(null);
                            }}
                        >
                            <X className="w-8 h-8" />
                        </button>

                        <div className="relative w-full h-full" onClick={(e) => e.stopPropagation()}>
                            <Image
                                src={selectedImage}
                                alt="Full Screen Preview"
                                fill
                                className="object-contain"
                                sizes="100vw"
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
