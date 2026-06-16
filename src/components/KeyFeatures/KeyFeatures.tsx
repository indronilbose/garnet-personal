"use client";

import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { parseLineBreaks } from "@/lib/parseLineBreaks";

interface FeatureItem {
  title: string;
  description: string;
  href?: string;
}

type GridCols = 2 | 3 | 4;

interface KeyFeaturesProps {
  subtitle: string;
  title: string;
  features: FeatureItem[];
  /** Controls desktop column count. Defaults to 4. */
  cols?: GridCols;
  /** If true, renders Title above Subtitle. Defaults to false. */
  titleFirst?: boolean;
  /** If true, applies a background image to the section. */
  bgImage?: boolean;
  /** Optional max-width class for the header container. Defaults to max-w-6xl. */
  maxW?: string;
  /** Optional gap class between title and subtitle. Defaults to mt-12. */
  subtitleGap?: string;
}

/** Maps col count to Tailwind desktop grid class. */
const colsClassMap: Record<GridCols, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

const KeyFeatures = ({
  subtitle,
  title,
  features,
  cols = 4,
  titleFirst = false,
  bgImage = false,
  maxW = "max-w-6xl",
  subtitleGap = "mt-12",
}: KeyFeaturesProps) => {
  const desktopColsClass = colsClassMap[cols] ?? "lg:grid-cols-4";
  
  // Dynamically treat subtitle as description if it's long, rendering the title first
  const isTitleFirst = titleFirst || (subtitle && subtitle.length > 25);

  const subtitleEl = (
    <p
      className={cn(
        "font-normal text-[16px] leading-[26px] tracking-[-0.05em] text-center align-middle capitalize font-sans mx-auto",
        isTitleFirst ? (subtitleGap || "mt-6") : "mb-5",
        bgImage ? "text-white" : "text-[#6F6F6F]"
      )}
    >
      {parseLineBreaks(subtitle)}
    </p>
  );

  const titleEl = (
    <h2
      className={cn(
        "font-medium text-[40px] leading-none tracking-[-0.05em] text-center align-middle capitalize font-sans mx-auto max-w-[600px]",
        bgImage ? "text-white" : "text-[#040404]"
      )}
    >
      {parseLineBreaks(title)}
    </h2>
  );

  return (
    <div className={cn("relative w-full overflow-hidden", !bgImage && "bg-white")}>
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
      <div className={cn("text-center mb-12 md:mb-20 mx-auto px-5 pt-4 md:pt-8", maxW)}>
        {isTitleFirst ? (
          <>
            {titleEl}
            {subtitleEl}
          </>
        ) : (
          <>
            {subtitleEl}
            {titleEl}
          </>
        )}
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 ${desktopColsClass} gap-6 pb-10`}>
        {features.map((feature, index) => {
          const Content = (
            <div
              className={cn(
                "group relative bg-white border border-[#E5E5E5] p-5 flex flex-col gap-4 h-full min-h-[180px] transition-all duration-500 overflow-hidden",
                feature.href && "cursor-pointer hover:border-[#ED1B24]/50"
              )}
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

              <div className="relative z-10">
                <div className="w-[30px] h-[30px] relative mb-2">
                  <Image
                    src="/about-us/card-icon.svg"
                    alt="Feature Icon"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-[#040404] font-medium text-[22px] leading-none tracking-[-0.05em] capitalize align-middle font-sans">
                    {feature.title}
                  </h3>
                  <p className="text-[#6F6F6F] font-normal text-[16px] leading-[26px] tracking-[-0.05em] capitalize align-middle font-sans">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          );

          return feature.href ? (
            <Link key={index} href={feature.href} className="block h-full">
              {Content}
            </Link>
          ) : (
            <div key={index} className="h-full">
              {Content}
            </div>
          );
        })}
      </div>
    </Container>
    </div>
  );
};

export default KeyFeatures;