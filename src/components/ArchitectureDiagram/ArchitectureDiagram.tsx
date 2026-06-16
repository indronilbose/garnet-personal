"use client";

import React from "react";
import Image from "next/image";
import Container from "../Container/Container";
import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  title?: string;
  subtitle?: string;
  image: string;
  alt?: string;
  className?: string;
  bgGray?: boolean;
}

const ArchitectureDiagram = ({
  title,
  subtitle,
  image,
  alt = "Architecture Diagram",
  className,
  bgGray = false,
}: ArchitectureDiagramProps) => {
  return (
    <section className={cn(bgGray ? "bg-[#F9F9F9]" : "bg-white", className)}>
      <Container withGrid pb className="pt-12 md:pt-28">
        {(title || subtitle) && (
          <div className="text-center mb-10 md:mb-16 max-w-4xl mx-auto px-4">
            {subtitle && (
              <p className="text-[#6F6F6F] font-normal text-[14px] md:text-[16px] leading-[26px] tracking-[-0.05em] uppercase mb-4">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-[#040404] font-medium text-[28px] sm:text-[32px] md:text-[40px] leading-tight tracking-[-0.05em] capitalize">
                {title}
              </h2>
            )}
          </div>
        )}
        
        <div className="relative w-full max-w-[1024px] mx-auto overflow-hidden bg-white flex items-center justify-center">
           <Image
            src={image}
            alt={alt}
            width={1024}
            height={1536}
            className="w-full h-auto object-contain"
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>
      </Container>
    </section>
  );
};

export default ArchitectureDiagram;

