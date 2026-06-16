"use client";

import React from "react";
import Container from "../Container/Container";
import Image from "next/image";

interface AgentArchitectureProps {
  subtitle: string;
  title: string;
  points: string[];
}

const ArrowDownIcon = () => (
  <div className="flex items-center justify-center w-[80px] py-2 relative z-10 mx-auto md:mx-0">
    <div className="bg-white rounded-full border border-[#8A1217] p-1 flex items-center justify-center shadow-sm">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#8A1217]">
        <path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  </div>
);

const AgentArchitecture = ({ subtitle, title, points }: AgentArchitectureProps) => {
  return (
    <div className="relative w-full bg-white overflow-hidden">
      <Container withGrid pb pt>
        {/* Header */}
        <div className="text-center mb-10 md:mb-16 mx-auto max-w-[600px]">
          <p className="font-normal text-[24px] leading-[100%] tracking-[-0.05em] text-center align-middle capitalize text-[#6F6F6F] font-sans mb-4">
            {subtitle}
          </p>
          <h2 className="font-medium text-[40px] leading-[100%] tracking-[-0.05em] text-center align-middle capitalize text-[#040404] font-sans">
            {title}
          </h2>
        </div>

        {/* Points List */}
        <div className="relative max-w-[845px] mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-[40px] top-[27px] bottom-[27px] w-[1px] bg-[#8A1217] z-0 hidden md:block" />

          <div className="flex flex-col">
            {points.map((point, index) => (
              <React.Fragment key={index}>
                <div
                  className="flex flex-col md:flex-row items-center relative z-10"
                >
                  {/* Number Badge (Outside/Overlapping) */}
                  <div className="flex-shrink-0 w-[80px] h-[55px] relative rounded-[10px] overflow-hidden flex items-center justify-center z-20 shadow-lg">
                    <Image
                      src="/platfrom/icon-bg.svg"
                      alt="Background"
                      fill
                      className="object-cover"
                      priority
                    />
                    <span className="relative z-10 font-medium text-[22px] leading-none tracking-[-0.05em] text-white font-helvetica">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Text Area (Bordered, Overlapped by Badge) */}
                  <div className="flex-grow w-full md:w-[765px] min-h-[77px] border border-[#E5E5E5] rounded-[10px] px-6 py-4 flex items-center justify-center bg-white md:ml-[-20px] z-50">
                    <p className="text-center max-w-[90%] font-bold text-[16px] leading-[100%] tracking-normal capitalize text-[#040404]">
                      {point}
                    </p>
                  </div>
                </div>

                {/* Downward Arrow (between items) */}
                {index < points.length - 1 && <ArrowDownIcon />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AgentArchitecture;