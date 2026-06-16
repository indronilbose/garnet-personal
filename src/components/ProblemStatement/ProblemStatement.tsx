"use client";

import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import TickIcon from "../../../public/about-us/tick-icon.svg";
interface ProblemStatementProps {
  title: string;
  description1: string;
  description2?: string;
  description3?: string;
  image: string;
  highlightText?: string;
  pointsTitle?: string;
  points?: string[];
}

const CheckIcon = () => (
  <Image
    src={TickIcon}
    alt=""
    aria-hidden="true"
    width={20}
    height={20}
    style={{ flexShrink: 0 }}
  />
);

const ProblemStatement = ({
  title,
  description1,
  description2,
  description3,
  image,
  highlightText,
  pointsTitle,
  points,
}: ProblemStatementProps) => {
  return (
    <section className="bg-white lg:-mt-10 relative z-10">
      <Container withGrid pb className="bg-white">
        <div className="flex flex-col lg:flex-row items-start justify-between pt-16 md:pt-24 pb-2 gap-12 px-5 md:px-20">
          {/* Left Column - Content */}
          <div className="w-full lg:w-[60%] flex flex-col gap-8 md:gap-4">
            <h2 className="text-[#040404] text-[28px] md:text-[40px] font-medium leading-[1] tracking-tighter capitalize align-middle">
              {title}
            </h2>

            <div className="flex flex-col gap-6 max-w-[677px] lg:min-h-[208px]">
              <div className="text-[#6F6F6F] text-[16px] font-normal leading-[26px] tracking-tighter capitalize align-middle">
                {highlightText && (
                  <p className="text-[#6F6F6F] text-[16px] font-bold leading-[26px] tracking-[-0.05em] capitalize flex items-center">
                    {highlightText}
                  </p>
                )}
                {description1}
              </div>
              {points && points.length > 0 && (
                <div className="flex flex-col gap-3">
                  {pointsTitle && (
                    <p className="text-[#6F6F6F] text-[16px] font-normal leading-[26px] tracking-[-0.05em] capitalize align-middle max-w-[677px]">
                      {pointsTitle}
                    </p>
                  )}
                  <ul className="flex flex-col gap-2">
                    {points.map((point, index) => (
                      <li key={index} className="flex items-center gap-3 max-w-[665px]">
                        <CheckIcon />
                        <span className="text-[#6F6F6F] text-[16px] font-normal leading-[26px] tracking-[-0.05em] capitalize align-middle">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {description2 && (
                <p className="text-[#6F6F6F] text-[16px] font-normal leading-[26px] tracking-tighter capitalize align-middle">
                  {description2}
                </p>
              )}
              {description3 && (
                <p className="text-[#6F6F6F] text-[16px] font-normal leading-[26px] tracking-tighter capitalize align-middle">
                  {description3}
                </p>
              )}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="w-full lg:w-[40%] flex justify-center lg:justify-end items-center">
            <div className="max-w-[262px] w-full">
              <Image
                src={image}
                alt="Problem Illustration"
                width={262}
                height={201}
                className="object-contain w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProblemStatement;
