"use client";

import React from "react";
import Container from "../Container/Container";

interface AboutClientProps {
  title: string;
  description1: string;
  description2?: string;
  description3?: string;
}

const AboutClient = ({
  title,
  description1,
  description2,
  description3,
}: AboutClientProps) => {
  return (
    <section className="bg-white lg:-mt-10 relative z-10">
      <Container withGrid pb className="bg-white">
        <div className="flex flex-col items-start justify-between pt-16 md:pt-24 pb-2 gap-12 px-5 md:px-20">
          {/* Content */}
          <div className="w-full lg:w-full flex flex-col gap-8 md:gap-10">
            <h2
              className="text-[#040404] leading-[1.1] tracking-tighter"
              style={{
                fontSize: "clamp(24px, 2.5vw, 36px)",
                fontWeight: 450,
              }}
            >
              {title}
            </h2>

            <div className="flex flex-col gap-6">
              <p className="text-[#6F6F6F] text-[14px] leading-[1.6] font-light tracking-tight">
                {description1}
              </p>
              {description2 && (
                <p className="text-[#6F6F6F] text-[12px] leading-[1.6] font-light tracking-tight">
                  {description2}
                </p>
              )}
              {description3 && (
                <p className="text-[#6F6F6F] text-[12px] leading-[1.6] font-light tracking-tight">
                  {description3}
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutClient;
