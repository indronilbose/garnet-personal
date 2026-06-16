"use client";
import React from 'react';
import Container from '../Container/Container';
import Image from 'next/image';
import Link from 'next/link';
import ImageOne from '../../../public/enterprise-section/architecting.png';
import ImageTwo from '../../../public/enterprise-section/assimilate-ai.png';
import ImageThree from '../../../public/enterprise-section/enterprise.png';

const intelligenceData = [
  {
    id: 1,
    tag: "RESEARCH",
    tagColor: "bg-[#E0E7FF] text-[#4338CA]",
    date: "OCT 24, 2024",
    title: "Architecting Resilience in Decoupled Global Energy Grids",
    linkText: "Read Analysis",
    linkHref: "#",
    image: ImageOne
  },
  {
    id: 2,
    tag: "WHITE PAPER",
    tagColor: "bg-[#F3E8FF] text-[#7E22CE]",
    date: "OCT 12, 2024",
    title: "The Autonomous Enterprise: From Concept to Production",
    linkText: "Download E-Book",
    linkHref: "#",
    image: ImageTwo
  },
  {
    id: 3,
    tag: "COMPANY",
    tagColor: "bg-[#E0E7FF] text-[#1D4ED8]",
    date: "SEP 20, 2024",
    title: "Assimilate AI Expands Edge Capabilities for Arctic Energy Ops",
    linkText: "Press Release",
    linkHref: "#",
    image: ImageThree
  }
];

const StrategicIntelligence = () => {
  return (
    <section className="py-12 md:py-20 bg-white">
      <Container>
        <div className="flex justify-between items-end mb-8 md:mb-10 px-2 lg:px-0">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-normal text-[#1A1A1A] tracking-tight">
            Strategic Intelligence
          </h2>
          <Link href="#" className="hidden md:flex text-blue-600 hover:text-blue-800 text-sm font-medium items-center gap-1 transition-colors group">
            View more
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {intelligenceData.map((item) => (
            <div key={item.id} className="flex flex-col group p-2 md:p-0">
              <div className="relative aspect-[16/9] mb-4 md:mb-6 overflow-hidden rounded-xl md:rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-3 mb-3 md:mb-4">
                <span className={`text-[9px] md:text-[10px] font-bold px-2 py-1 rounded ${item.tagColor} tracking-wider uppercase`}>
                  {item.tag}
                </span>
                <span className="text-[9px] md:text-[10px] text-gray-400 font-medium tracking-wider uppercase">
                  {item.date}
                </span>
              </div>
              <h3 className="text-base md:text-lg font-medium text-[#1A1A1A] leading-snug mb-4 line-clamp-2">
                {item.title}
              </h3>
              <Link href={item.linkHref} className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 mt-auto transition-colors group/link">
                {item.linkText}
                <span className="group-hover/link:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 flex md:hidden justify-center px-4">
           <Link href="#" className="text-blue-600 font-medium text-sm flex items-center gap-1">
             View more <span>→</span>
           </Link>
        </div>
      </Container>
    </section>
  );
};

export default StrategicIntelligence;
