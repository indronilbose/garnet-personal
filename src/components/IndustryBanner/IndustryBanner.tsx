"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../Container/Container";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { parseLineBreaks } from "@/lib/parseLineBreaks";


type Props = {
  image: string;
  title: string;
  subtitle?: string;
  leadIn?: string;
  description?: string;
  description2?: string;
  buttonText?: string;
  link?: string;
  buttonWidth?: string;
  onButtonClick?: () => void;
  alt?: string;
  hideButton?: boolean;
  titleWidth?: string;
  titleHeight?: string;
  descriptionWidth?: string;
  descriptionHeight?: string;
  metadata?: {
    author: string;
    date: string;
    readTime: string;
  };
};

const IndustryBanner = ({
  image,
  title,
  subtitle,
  leadIn,
  description,
  description2,
  buttonText = "Read More",
  link = "#",
  buttonWidth = "max-content",
  alt = "Banner Image",
  hideButton = false,
  titleWidth,
  titleHeight,
  descriptionWidth,
  descriptionHeight,
  metadata,
  onButtonClick,
}: Props) => {
  return (
    <section className="relative w-full h-[520px] lg:h-[610px] xl:h-[710px] overflow-hidden bg-[#040404]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />
      </div>

      {/* Content */}
      <Container withGrid className="relative z-20 h-full flex items-center pt-24 md:pt-0">
        <div className="w-full sm:w-[85%] md:w-[75%] lg:w-[65%] max-w-[800px] animate-in fade-in slide-in-from-left-8 duration-1000">

          <h1 
            className="text-white font-medium leading-[1.1] text-[26px] sm:text-[32px] md:text-[40px] tracking-tighter capitalize align-middle overflow-hidden w-full h-auto md:w-[var(--title-width)] md:h-[var(--title-height)]"
            style={{ 
              "--title-width": titleWidth || "auto", 
              "--title-height": titleHeight || "auto" 
            } as React.CSSProperties}
          >
            {parseLineBreaks(title)}
          </h1>

          {subtitle && (
            <p className="text-white/60 mt-3 text-[16px] md:text-[24px] font-normal leading-[1.2] md:leading-[1] tracking-tighter capitalize align-middle">
              {parseLineBreaks(subtitle)}
            </p>
          )}

          <p 
            className="text-white/60 mt-4 text-[16px] md:text-[24px] font-normal leading-[1.2] md:leading-[1] tracking-tighter capitalize align-middle overflow-hidden w-full h-auto md:w-[var(--description-width)] md:h-[var(--description-height)]"
            style={{ 
              "--description-width": descriptionWidth || "auto", 
              "--description-height": descriptionHeight || "auto" 
            } as React.CSSProperties}
          >
            {parseLineBreaks(description)}
          </p>
          <p className="text-white/60 text-[16px] md:text-[24px] font-normal leading-[1.2] md:leading-[1] tracking-tighter capitalize align-middle">
            {parseLineBreaks(description2)}
          </p>

          {metadata && (
            <div 
              className="flex items-center mt-8 text-white/80 capitalize align-middle"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "100%",
                letterSpacing: "-0.05em",
                gap: "45px"
              }}
            >
              <span style={{ width: "74px", display: "inline-block" }}>{metadata.author}</span>
              <span>{metadata.date}</span>
              <span>{metadata.readTime}</span>
            </div>
          )}

          {!hideButton && !metadata && (
            <div className="mt-6">
              {onButtonClick ? (
                <button
                  type="button"
                  onClick={onButtonClick}
                  style={{
                    width: buttonWidth,
                    height: "39px",
                    borderRadius: "6px",
                    padding: "10px 20px",
                    gap: "10px",
                    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "100%",
                    letterSpacing: "-0.05em",
                    verticalAlign: "middle",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    border: "none",
                  }}
                  className="bg-primary hover:bg-primary-dark text-white capitalize"
                >
                  {buttonText}
                  <img src="/home/add.svg" alt="" className="w-3.5 h-3.5 flex-shrink-0" />
                </button>
              ) : (
                <PrimaryButton name={buttonText} url={link} width={buttonWidth} />
              )}
            </div>
          )}

        </div>
      </Container>
    </section>
  );
};

export default IndustryBanner;
