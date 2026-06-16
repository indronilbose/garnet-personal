"use client";
import React from "react";
import Container from "../Container/Container";
import { BarChart3, Cloud, Code2, Database } from "lucide-react";

const techLogos = [
    { name: "Google Cloud", icon: <Cloud className="w-5 h-5 text-white/70" /> },
    { name: "Azure", icon: <Cloud className="w-5 h-5 text-white/70" /> },
    { name: "aws", icon: <span className="font-bold text-lg text-white/70 italic">aws</span> },
    { name: "Snowflake", icon: <Cloud className="w-5 h-5 text-white/70" /> },
    { name: "Tableau", icon: <BarChart3 className="w-5 h-5 text-white/70" /> },
    { name: "PowerBI", icon: <BarChart3 className="w-5 h-5 text-white/70" /> },
];

const categories = [
    {
        title: "Visualization",
        icon: <BarChart3 className="w-5 h-5 text-blue-500" />,
        items: ["Microsoft PowerBI", "Tableau", "Google Looker Studio"],
    },
    {
        title: "Cloud Infrastructure",
        icon: <Cloud className="w-5 h-5 text-blue-500" />,
        items: ["AWS", "Microsoft Azure", "Google Cloud Platform"],
    },
    {
        title: "Data Processing",
        icon: <Code2 className="w-5 h-5 text-blue-500" />,
        items: ["Python", "SQL", "Apache Spark"],
    },
    {
        title: "Database",
        icon: <Database className="w-5 h-5 text-blue-500" />,
        items: ["Snowflake", "PostgreSQL", "MongoDB"],
    },
];

const AiTechnologySection = () => {
    return (
        <section className="bg-[#040B16] py-20">
            <Container>
                <div className="flex flex-col items-center mb-16">
                    <h2 className="text-white text-3xl md:text-4xl font-bold text-center mb-4">
                        Powered by Best-in-Class Technology
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
                </div>

                {/* Logos Row */}
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-20 opacity-80">
                    {techLogos.map((logo, index) => (
                        <div key={index} className="flex items-center gap-2 hover:opacity-100 transition-opacity cursor-default">
                            {logo.icon}
                            <span className="text-white/70 font-semibold text-lg">{logo.name === 'aws' ? '' : logo.name}</span>
                        </div>
                    ))}
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            className="bg-[#0E1623] border border-white/10 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 group"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                                    {category.icon}
                                </div>
                                <h3 className="text-white text-xl font-bold">{category.title}</h3>
                            </div>
                            <ul className="space-y-4">
                                {category.items.map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-white/60 text-base group-hover:text-white/80 transition-colors">
                                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default AiTechnologySection;
