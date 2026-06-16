"use client";

import Container from "@/components/Container/Container";
import Image from "next/image";
import React from "react";

interface EventCardProps {
  tag?: string;
  headerTitle?: string;
  headerDescription?: string;
  leftTitle?: React.ReactNode;
  cardTitle?: string;
  date?: string;
  location?: string;
  body?: string;
  buttonText?: string;
  buttonLink?: string;
}

export default function EventCard({ 
  tag, 
  headerTitle, 
  headerDescription,
  leftTitle,
  cardTitle,
  date,
  location,
  body,
  buttonText,
  buttonLink
}: EventCardProps) {

  return (
    <Container withGrid pt pb noPadding className="bg-white">
      
      {/* Header Section */}
      {(tag || headerTitle || headerDescription) && (
        <div className="col-span-full flex flex-col items-center text-center mb-16 px-5 w-full mx-auto">
          {tag && (
            <p 
              className="capitalize mb-4"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "24px",
                fontWeight: 400,
                lineHeight: "100%",
                letterSpacing: "-0.05em",
                color: "#6F6F6F"
              }}
            >
              {tag}
            </p>
          )}
          {headerTitle && (
            <h2 
              className="capitalize mb-6"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "40px",
                fontWeight: 500,
                lineHeight: "100%",
                letterSpacing: "-0.05em",
                maxWidth: "600px"
              }}
            >
              {headerTitle}
            </h2>
          )}
          {headerDescription && (
            <p 
              className=""
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "18px",
                fontWeight: 400,
                lineHeight: "26px",
                letterSpacing: "-0.02em",
                color: "#6F6F6F",
                maxWidth: "672px"
              }}
            >
              {headerDescription}
            </p>
          )}
        </div>
      )}

      {/* Split Card Section */}
      <div
        className="col-span-full flex flex-col lg:flex-row overflow-hidden border border-gray-200"
        style={{
          width: "100%",
          minHeight: "717px",
          opacity: 1,
        }}
      >
        {/* Left Side */}
        <div
          className="lg:w-1/2 flex flex-col p-6 md:p-10 xl:p-12 relative overflow-hidden min-w-0 bg-black"
          style={{ minHeight: "717px" }}
        >
          <div className="absolute inset-0 z-0">
            <Image
              src="/Unifield/unified-ectangle-bg.svg"
              alt="Background Decoration"
              fill
              className="object-cover"
              priority
            />
          </div>
          
          {/* Top Logo */}
          <div
            className="absolute z-10 w-10 h-10"
            style={{ top: "40px", left: "104px" }}
          >
            <Image
              src="/Unifield/g-icon.svg"
              alt="G Logo"
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          </div>

          <div
            className="absolute z-10 text-white"
            style={{
              top: "410px",
              left: "104px",
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: "20px",
              fontWeight: 500,
              lineHeight: "100%",
            }}
          >
            15<sup className="lowercase">th</sup>
          </div>

          <div
            className="absolute z-10"
            style={{
              top: "452px",
              left: "104px",
              width: "505px",
              height: "98px",
            }}
          >
            <h2
              className="text-white capitalize"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "40px",
                fontWeight: 500,
                lineHeight: "100%",
                letterSpacing: "-0.05em",
                verticalAlign: "middle"
              }}
            >
              {leftTitle}
            </h2>
            
            <div className="mt-8">
              <a 
                href={buttonLink || "#"} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-[#040404] px-6 py-2.5 rounded-[6px] text-[14px] font-medium inline-flex items-center gap-3 hover:bg-gray-100 transition-colors"
              >
                {buttonText || "Register Now"} <span className="flex items-center justify-center w-5 h-5 rounded-sm bg-[#ED1B24] text-white text-[12px]">+</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div
          className="lg:w-1/2 p-6 md:p-10 xl:p-20 flex flex-col relative min-w-0 bg-white"
          style={{ minHeight: "717px" }}
        >
          <div className="flex flex-col h-full justify-between">
            <div>
              {/* Text Content */}
              <h3
                className="text-gray-900 mb-8 capitalize align-middle"
                style={{
                  width: "488px",
                  maxWidth: "100%",
                  height: "147px",
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: "40px",
                  fontWeight: 500,
                  lineHeight: "110%",
                  letterSpacing: "-0.05em",
                  verticalAlign: "middle",
                }}
              >
                {cardTitle}
              </h3>

              <p
                className="text-[#6F6F6F] capitalize align-middle mb-12"
                style={{
                  width: "352px",
                  height: "78px",
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "26px",
                  letterSpacing: "-0.05em",
                  verticalAlign: "middle"
                }}
              >
                {body}
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-auto">
              <p
                className="text-[#040404] font-medium uppercase"
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: "32px",
                  lineHeight: "100%",
                  letterSpacing: "-0.02em",
                }}
              >
                {date}
              </p>
              <p
                className="text-[#040404]"
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: "32px",
                  fontWeight: 400,
                  lineHeight: "120%",
                  letterSpacing: "-0.02em",
                }}
              >
                {location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
