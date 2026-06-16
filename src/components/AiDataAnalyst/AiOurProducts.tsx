"use client";
import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import Link from "next/link";
import { Phone, LayoutDashboard, FileText, ArrowRight } from "lucide-react";
import ImageOne from "../../../public/ai/bgone.png";
import ImageTwo from "../../../public/ai/bgtwo.png";
import ImageThree from "../../../public/ai/bgthree.png";
import IconOne from "../../../public/ai/callops-icon.png";
import IconTwo from "../../../public/ai/bgthree.png";
import IconThree from "../../../public/ai/bgthree.png";
const products = [
    {
        id: 1,
        title: "CallOps",
        category: "AI Calling Platform",
        description: "AI-powered calling platform for inbound & outbound calls across industries",
        image: ImageOne,
        icon: <Phone className="w-5 h-5 text-white" />,
        link: "https://callops.io/",
    },
    {
        id: 2,
        title: "CXO Nexus",
        category: "Conversational AI Analytics",
        description: "AI-powered conversational analytics platform with natural language data querying",
        image: ImageTwo,
        icon: <LayoutDashboard className="w-5 h-5 text-white" />,
        link: "https://geneilytics.com/",
    },
    {
        id: 3,
        title: "OCR",
        category: "Document AI",
        description: "Smart OCR System with AI-powered document data extraction",
        image: ImageThree,
        icon: <FileText className="w-5 h-5 text-white" />,
        link: "https://geneilytics.com/",
    },
];

const AiOurProducts = () => {
    return (
        <section className="bg-[#040B16] py-4">
            <Container>
                <div className="text-center mb-8">
                    <h2 className="text-white text-3xl md:text-4xl font-bold">Our Products</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="group bg-[#0E1623] rounded-3xl overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all duration-500 flex flex-col h-full"
                        >
                            <div className="relative h-[240px] w-full overflow-hidden shrink-0">
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1623] via-transparent to-transparent opacity-60"></div>

                                <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full">
                                    <span className="text-white text-xs font-medium">{product.category}</span>
                                </div>

                                <div className="absolute bottom-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-500">
                                    {product.icon}
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-white text-2xl font-semibold mb-4">{product.title}</h3>
                                <p className="text-white/60 text-base leading-relaxed mb-8 flex-grow line-clamp-2 overflow-hidden max-w-[428px]">
                                    {product.description}
                                </p>
                                <Link
                                    href={product.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-blue-500 font-semibold hover:text-blue-400 transition-colors group/link mt-auto"
                                >
                                    Learn more
                                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default AiOurProducts;
