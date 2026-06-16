"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

type Props = {
  image: string;
  title: string;
  subtitle?: string;
  description: string;
  buttonText: string;
  link: string;
  alt?: string;
};

const CaseStudiesBanner = ({
  image,
  title,
  subtitle,
  description,
  buttonText,
  link,
  alt = "Case Studies Banner",
}: Props) => {
  return (
    <section
      className="relative w-full min-h-[600px] lg:min-h-[640px] flex flex-col overflow-hidden"
      style={{
        background: "radial-gradient(73.47% 94.63% at 92.27% 0%, #ED1B24 0%, #040404 100%)"
      }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          className="object-cover object-center lg:object-[center_35%]"
          sizes="100vw"
        />
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div
          className="animate-in fade-in slide-in-from-left-8 duration-1000 ease-out"
          style={{
            position: "absolute",
            left: "clamp(40px, 8.6vw, 155px)",
            top: "clamp(120px, 12vw, 200px)",
            maxWidth: "clamp(300px, 60vw, 850px)",
            pointerEvents: "auto",
          }}
        >
          <h1
            className="text-white font-medium max-w-[500px]"
            style={{
              fontSize: "clamp(22px, 2.3vw, 42px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
            }}
          >
            {title}
          </h1>

          {/* Description Block */}
          <div className="mt-5 lg:mt-6 max-w-[963px] flex flex-col gap-1.5 lg:gap-2">
            {subtitle && (
              <p
                className="text-white/50 font-normal mt-3 lg:mt-[1.5vh]"
                style={{
                  fontSize: "clamp(20px, 2.3vw, 22px)",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.45,
                }}
              >
                {subtitle}
              </p>
            )}
            <p
              className="text-white/50 font-normal"
              style={{
                fontSize: "clamp(20px, 2.3vw, 22px)",
                fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
                fontWeight: 400,
                letterSpacing: "-0.01em",
                lineHeight: 1.15,
              }}
            >
              {description}
            </p>
          </div>

          <div className="mt-10 lg:mt-[5vh] pb-12">
            <Link
              href={link}
              className="inline-flex items-center gap-2.5 bg-[#ED1B24] text-white px-[20px] py-[10px] h-[39px] rounded-[6px] transition-all duration-300 hover:bg-[#B81D23] hover:shadow-[0_0_20px_rgba(237,27,36,0.3)] group active:scale-[0.98] font-normal tracking-[-0.05em]"
              style={{
                fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
                fontSize: "16px",
              }}
            >
              {buttonText}
              <div className="w-[16px] h-[16px] rounded-sm bg-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-90">
                <Plus className="w-[10px] h-[10px] text-[#ED1B24] stroke-[4px]" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default CaseStudiesBanner;
