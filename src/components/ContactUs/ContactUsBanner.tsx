"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

type Props = {
  image: string;
  title: string;
  subtitle?: string;
  leadIn?: string;
  description: string;
  buttonText: string;
  link: string;
  alt?: string;
};

const ContactUsBanner = ({
  image,
  title,
  subtitle,
  leadIn,
  description,
  buttonText,
  link,
  alt = "Banner Image",
}: Props) => {
  return (
    <section className="relative w-full min-h-[600px] lg:min-h-[640px] flex flex-col overflow-hidden bg-[#040404]">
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

      {/* Content Container - Senior Dev Approach: Using consistent offsets from About Us / Hero sections */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div
          className="animate-in fade-in slide-in-from-left-8 duration-1000 ease-out"
          style={{
            position: "absolute",
            left: "clamp(40px, 8.6vw, 155px)",
            top: "clamp(150px, 14vw, 260px)",
            maxWidth: "clamp(500px, 65vw, 950px)",
            pointerEvents: "auto",
          }}
        >
          {/* Main Headline - Fluid Typography */}
          {/* <h1
            className="text-white font-medium tracking-[-0.02em] leading-[1.1] max-w-[620px] whitespace-pre-line"
            style={{
              fontSize: "clamp(24px, 2.4vw, 40px)",
              fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
            }}
          >
            {title}
          </h1> */}
          <h1
            className="text-[#F5F5F5] font-medium tracking-[-0.015em] leading-[1.15] max-w-[560px] whitespace-pre-line"
            style={{
              fontSize: "clamp(26px, 2.2vw, 44px)",
              fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
            }}
          >
            {title}
          </h1>

          {/* Sub-headline / Slogan - Fluid Typography */}
          {/* {subtitle && (
            <p
              className="text-white/70 font-medium tracking-tight mt-3 lg:mt-[1.5vh] leading-snug"
              style={{
                fontSize: "clamp(14px, 1.2vw, 22px)",
              }}
            >
              {subtitle}
            </p>
          )} */}

          <div className="mt-3 lg:mt-[4vh] space-y-3 max-w-[750px]">
            {/* Bold Lead-in */}
            {leadIn && (
              <h3
                className="text-white/50 font-medium tracking-[-0.01em] leading-[0.05]"
                style={{
                  fontSize: "clamp(17px, 1.3vw, 20px)",
                  fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
                }}
              >
                {leadIn}
              </h3>
            )}

            {/* Main Description */}
            <p
              className="text-white/75 font-light max-w-[750px] leading-[1.15] tracking-[-0.05em] whitespace-pre-line"
              style={{
                fontSize: "clamp(17px, 1.5vw, 19px)",
                fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
              }}
            >
              {description}
            </p>
          </div>

          {/* Call to Action */}
          <div className="mt-10 lg:mt-[6vh] pb-12">
            <Link
              href={link}
              className="inline-flex items-center gap-3 bg-[#ED1B24] text-white px-4 py-2 rounded-[4px] transition-all duration-300 hover:bg-[#B81D23] hover:shadow-[0_0_20px_rgba(237,27,36,0.35)] group active:scale-[0.98] font-helvetica font-light text-sm tracking-tight"
            >
              {buttonText}
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center transition-transform duration-300 group-hover:rotate-90">
                <Plus className="w-3.5 h-3.5 text-white stroke-[3.5px]" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Gradient (Subtle) */}
      <div className="absolute bottom-0 left-0 w-full h-[20vh] bg-gradient-to-t from-black to-transparent z-15 pointer-events-none" />
    </section>
  );
};

export default ContactUsBanner;