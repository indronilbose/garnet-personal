import React from 'react';
import Image from 'next/image';
import Container from '../Container/Container';
import { cn } from '@/lib/utils';

interface SolutionItem {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface IndustrySolutionProps {
  subtitle?: string;
  title?: string;
  solutions: SolutionItem[];
  /** If true, applies a background image to the section and makes header text white. */
  bgImage?: boolean;
}

const IndustrySolution = ({ subtitle, title, solutions, bgImage = false }: IndustrySolutionProps) => {
  return (
    <section className={cn("relative w-full overflow-hidden", !bgImage && "bg-white")}>
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src="/home/section-bg.jpg"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>
      )}
      <Container withGrid pb pt className={cn("relative z-10", bgImage ? "bg-transparent" : "bg-white")}>
        {(title || subtitle) && (
          <div className="text-center mb-16 max-w-xl mx-auto">
            {subtitle && (
              <p className={cn(
                "text-[20px] md:text-[24px] font-normal leading-[1] tracking-tighter capitalize align-middle mb-3 text-center",
                bgImage ? "text-[#D2A0A2]" : "text-[#6F6F6F]"
              )}>
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className={cn(
                "text-[28px] md:text-[40px] font-medium tracking-tighter leading-[1.1] max-w-[500px] mx-auto",
                bgImage ? "text-white" : "text-[#040404]"
              )}>
                {title}
              </h2>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white border border-[#E5E5E5] p-6 flex flex-col h-full transition-all duration-500 overflow-hidden cursor-pointer hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:border-[#ED1B24]/50"
            >
              {/* Hover Effect Pattern */}
              <div className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none z-0">
                <Image
                  src="/home/card-hover-effect.png"
                  alt="Hover Pattern"
                  width={150}
                  height={150}
                  className="object-contain -translate-x-2 -translate-y-2"
                />
              </div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-4">
                  <Image
                    src="/about-us/card-icon.svg"
                    alt={item.title}
                    width={30}
                    height={30}
                    className="object-contain"
                  />
                </div>

                <h3 className="text-base md:text-[22px] font-medium mb-2 tracking-tight text-[#040404]">
                  {item.title}
                </h3>
                <p className="text-[#6F6F6F] text-[16px] font-normal leading-relaxed tracking-tighter">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default IndustrySolution;
