"use client";
import React from 'react';
import Container from '../Container/Container';
import Image from 'next/image';
import Link from 'next/link';
import APattern from '../../../public/enterprise-section/a-pattern.png';
import IsoBadges from '../../../public/enterprise-section/iso.png';



const EnterpriseSection = () => {
  return (
    <section className="py-12 md:py-16 bg-white">
      <Container>
        <div className="relative bg-[#3B2DFF] rounded-[32px] md:rounded-[40px] px-8 md:px-16 py-12 md:py-24 overflow-hidden flex flex-col md:flex-row items-center text-left">

          {/* Background Pattern - Stylized 'A' */}
          <div className="absolute right-0 top-0 w-full md:w-[60%] h-full opacity-30 md:opacity-40 pointer-events-none select-none z-0 translate-x-[20%] md:translate-x-0 translate-y-[20%] md:translate-y-0">
            <Image
              src={APattern}
              alt="Assimilate Pattern"
              fill
              placeholder="blur"
              className="object-contain object-right-bottom"
            />
          </div>

          <div className="relative z-10 max-w-2xl text-left">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium text-white mb-6 md:mb-8 leading-[1.1] tracking-tight">
              Re-Engineering the <br className="hidden md:block" /> Enterprise Core
            </h2>
            <p className="text-white/80 text-sm md:text-lg font-light mb-8 md:mb-12 max-w-md leading-relaxed">
              We modernize complex architectures and automate intricate workflows to drive long-term operational excellence.
            </p>

            {/* Custom Button with Brackets */}
            <div className="relative inline-block group cursor-pointer ml-2 md:ml-0">
              {/* Brackets */}
              <div className="absolute -top-2 md:-top-3 -left-2 md:-left-3 w-3 h-3 md:w-4 md:h-4 border-t-2 border-l-2 border-white/40 group-hover:border-white transition-colors" />
              <div className="absolute -bottom-2 md:-bottom-3 -right-2 md:-right-3 w-3 h-3 md:w-4 md:h-4 border-b-2 border-r-2 border-white/40 group-hover:border-white transition-colors" />

              <Link href="#" className="block px-6 md:px-8 py-3 md:py-3.5 text-[9px] md:text-xs font-bold text-white tracking-[0.2em] transition-all group-hover:text-blue-200">
                SCHEDULE AN AI CONSULTATION
              </Link>
            </div>
          </div>
        </div>

        {/* ISO Badges Section */}
        <div className="flex justify-center mt-10 md:mt-16 px-4">
          <div className="relative w-full max-w-[320px] md:max-w-[400px] h-16 md:h-24">
            <Image 
              src={IsoBadges} 
              alt="ISO Certifications"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default EnterpriseSection;
