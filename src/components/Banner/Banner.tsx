"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  image: any;
  title: string;
  description: string;
  buttonText?: string;
  link?: string;
  margin?: string; // Kept for backward compatibility but not actively used in the new layout
  alt?: string;
};

const Banner = ({
  image,
  title,
  description,
  buttonText,
  link,
  alt = "Banner Image",
}: Props) => {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "clamp(500px, 45vw, 710px)" }}>
      {/* Background Image */}
      <Image
        src={image}
        alt={alt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Content Container (Matches HeroSection positioning logic) */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div 
          className="w-full h-full max-w-[1728px] mx-auto relative"
          style={{ pointerEvents: "none" }}
        >
          <div
            className="banner-text-container"
            style={{
              position: "absolute",
              left: "clamp(24px, 10.32vw, 185px)",
              top: "clamp(295px, 55.08vw, 520px)",
              maxWidth: "clamp(380px, 45vw, 720px)",
              pointerEvents: "auto",
            }}
          >
            <h1
              className="text-white"
              style={{
                fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
                fontWeight: 500,
                fontSize: "clamp(28px, 2.5vw, 40px)",
                lineHeight: "1.22",
                letterSpacing: "-0.05em",
                margin: 0,
                textTransform: "capitalize",
              }}
            >
              {title}
            </h1>

            <p
              style={{
                fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(15px, 1.4vw, 22px)",
                lineHeight: "1.38",
                letterSpacing: "-0.05em",
                textTransform: "capitalize",
                color: "rgba(255, 255, 255, 0.6)",
                marginTop: "clamp(12px, 1.15vw, 22px)",
              }}
            >
              {description}
            </p>

            {buttonText && (
              <div className="flex items-center gap-4 flex-wrap" style={{ marginTop: "clamp(20px, 2.08vw, 40px)" }}>
                <Link
                  href={link || "#"}
                  className="flex items-center justify-center gap-2 text-white bg-[#ED1B24] transition-all duration-200 hover:opacity-90 px-5 py-3 rounded-md border-none"
                  style={{
                    fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
                    fontSize: "clamp(13px, 0.78vw, 15px)",
                    fontWeight: 300,
                    letterSpacing: "-0.02em",
                  }}
                >
                  <span className="flex items-center justify-center w-4 h-4 rounded-sm bg-white/20">
                    <Plus className="w-3 h-3 text-white stroke-[3px]" />
                  </span>
                  {buttonText}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Styles (Responsive Overrides) */}
      <style jsx>{`
        @media (max-width: 1024px) {
          .banner-text-container {
            left: 40px !important;
            max-width: 480px !important;
          }
        }
        @media (max-width: 768px) {
          .banner-text-container {
            left: 24px !important;
            right: 24px !important;
            max-width: calc(100% - 48px) !important;
          }
        }
        @media (max-width: 480px) {
          .banner-text-container {
            left: 16px !important;
            right: 16px !important;
            max-width: calc(100% - 32px) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Banner;
