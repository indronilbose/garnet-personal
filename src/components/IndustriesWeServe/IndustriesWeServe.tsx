"use client";
import React, { useRef, useEffect, useState } from "react";
import Container from "../Container/Container";
import SectionHeading from "../HeadingComponent/SectionHeading";
import ImageOne from "../../../public/case-studies/Rectangle_industries.png";

const industries = [
  {
    id: "01",
    title: "SUPPLY CHAIN &\nLOGISTICS",
    description: "Driving intelligence across global supply networks we enable real-time logistics control with AI-powered WMS, IoT-based fleet tracking, and predictive operational insights.",
    bgColor: "bg-[#3B2DFF]",
    icon: (
      <svg className="w-full h-full text-white/50" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="71" cy="29" r="2.5" fill="white"/>
      </svg>
    )
  },
  {
    id: "02",
    title: "SUSTAINABILITY\n& ESG",
    description: "From waste management and carbon credit tracking to smart facility and energy management, we help enterprises operationalize ESG at scale to embed accountability into their sustainability initiatives.",
    bgColor: "bg-[#3B2DFF]",
    icon: (
      <svg className="w-full h-full text-white/50" viewBox="0 0 100 100" fill="none">
        <circle cx="38" cy="40" r="18" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="62" cy="40" r="18" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="38" cy="64" r="18" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="62" cy="64" r="18" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="50" cy="52" r="2.5" fill="white"/>
      </svg>
    )
  },
  {
    id: "03",
    title: "ENERGY, MANUFACTURING\n& RESOURCES",
    description: "We have been transforming industrial operations through data intelligence spanning, oil and gas analytics, smart manufacturing, textilefocused PLM, and decentralized IIoT and blockchain frameworks.",
    bgColor: "bg-[#3B2DFF]",
    icon: (
      <svg className="w-full h-full text-white/50" viewBox="0 0 100 100" fill="none">
        <circle cx="35" cy="65" r="15" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="65" cy="35" r="15" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="50" cy="50" r="2.5" fill="white"/>
      </svg>
    )
  },
  {
    id: "04",
    title: "BFSI & HEALTHCARE\nSUPPORTING",
    description: "Regulated industries with secure, compliant data ecosystems that enable advanced analytics, risk governance, and integrated enterprise platforms.",
    bgColor: "bg-[#3B2DFF]",
    icon: (
      <svg className="w-full h-full text-white/50" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="42" cy="50" r="15" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="57" cy="46" r="2.5" fill="white"/>
      </svg>
    )
  }
];

const IndustriesWeServe = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const { top, height } = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // We want to calculate progress as the user scrolls through the tall section
      const maxScroll = height - windowHeight;
      let progress = 0;

      if (top <= 0 && maxScroll > 0) {
        progress = Math.min(1, Math.abs(top) / maxScroll);
      }

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const numCards = industries.length;
  const virtualIndex = scrollProgress * (numCards - 1);

  return (
    <section ref={sectionRef} className="mt-16 lg:mt-32 bg-black text-white relative h-[400vh] md:h-[500vh]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Background dotted pattern */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none bg-no-repeat"
          style={{
            backgroundImage: `url(${ImageOne.src})`,
            backgroundPosition: 'left center',
            backgroundSize: 'contain',
          }}
        />
        <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 px-6 md:px-8 w-full max-w-7xl mx-auto">
          {/* Left Content */}
          <div className="flex flex-col justify-center max-w-lg pt-6 md:pt-10 lg:pt-0">
            <p className="text-[10px] md:text-xs tracking-widest text-gray-400 mb-2 md:mb-4 uppercase">Industries</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 md:mb-6 uppercase tracking-wide leading-tight">
              Industries <br /> We Serve
            </h2>
            <p className="text-gray-400 text-xs md:text-sm lg:text-base leading-relaxed mb-6">
              Engage With Our Ecosystem And Explore AI-Driven Platforms Engineered For Mission-Critical Industries.<br className="hidden md:block" /><br className="hidden md:block" />
              Gain Early Access To Scalable Solutions Transforming Global Operations Across Logistics, Sustainability, Energy, And Enterprise Systems.
            </p>

            <div className="mt-4 md:mt-8 flex items-center justify-center border border-gray-700 w-fit px-6 md:px-8 py-3 md:py-4 relative group cursor-pointer hover:border-blue-500 transition-colors">
              <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white" />
              <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white" />
              <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white" />
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white" />
              <span className="text-[10px] md:text-xs tracking-widest uppercase font-semibold text-gray-400 group-hover:text-white transition-colors">
                Industries
              </span>
            </div>
          </div>

          {/* Right Content - Cards Stack */}
          <div className="flex flex-col items-center justify-center h-[400px] md:h-[500px] lg:h-[600px]">
            <div className="relative w-full h-full max-w-xl mx-auto mt-6 md:mt-8">
              {industries.map((ind, idx) => {
                const offset = idx - virtualIndex;
                const isPast = offset < 0;

                return (
                  <div
                    key={ind.id}
                    className={`absolute top-0 left-0 w-full h-[90%] md:h-[85%] rounded-[24px] md:rounded-[32px] p-6 md:p-8 lg:p-12 flex flex-col justify-between ${ind.bgColor} shadow-2xl transition-all duration-150 ease-out`}
                    style={{
                      transform: isPast
                        ? `translateY(0) scale(${Math.max(0.9, 1 + offset * 0.05)})`
                        : `translateY(${offset * 110}%)`,
                      opacity: isPast
                        ? Math.max(0, 1 + offset * 0.5)
                        : 1,
                      zIndex: idx,
                    }}
                  >
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl md:text-2xl lg:text-[34px] font-normal whitespace-pre-line leading-[1.2] tracking-wide">
                        {ind.title}
                      </h3>
                      <div className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 flex shrink-0 items-center justify-center translate-y-[-10px]">
                        {ind.icon}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs md:text-sm font-light tracking-wide opacity-80 mb-4 md:mb-6 block">
                        {ind.id}
                      </span>
                      <div className="w-full h-px bg-white/10 mb-4 md:mb-8" />
                      <p className="text-sm md:text-base lg:text-[17px] text-white/90 leading-relaxed font-light line-clamp-4 md:line-clamp-none">
                        {ind.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
