"use client";

import React from "react";
import Image from "next/image";
import Container from "../Container/Container";

type Props = {
  title?: string;
  challenges?: { text: string }[];
  imageSrc?: string;
  imageAlt?: string;
};

const IndustryChallenges = ({
  title = "Industry Challenges",
  challenges = [],
  imageSrc = "/about-us/industry-hand-image.png",
  imageAlt = "Industry Challenges",
}: Props) => {
  return (
    <section className="bg-white lg:-mt-10 relative z-10 pb-10 md:pb-20">
      <Container withGrid pt pb className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-0">
          <div className="lg:col-span-5 z-10 px-4 md:px-0 md:pl-20">
            <h2 className="text-[24px] md:text-[40px] font-medium tracking-tighter mb-8">
              {title}
            </h2>

            <div className="space-y-3 max-w-[548px]">
              {challenges.map((challenge, index) => (
                <div
                  key={index}
                  className="relative bg-white border border-[#DADADA] p-4 md:p-6 flex items-center gap-4 md:gap-5 group transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
                >
                  {/* Red left accent line */}
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#ED1B24]" />

                  {/* Check Icon Square Box */}
                  <div className="flex-shrink-0 flex items-center justify-center">
                    <Image
                      src="/home/round-check-icon.svg"
                      alt="Check Icon"
                      width={30}
                      height={30}
                      className="object-contain"
                    />
                  </div>

                  {/* Text Content */}
                  <p className="text-[#6F6F6F] text-sm md:text-base font-normal leading-[1.4] md:leading-[26px] tracking-normal">
                    {challenge.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 relative flex justify-end items-start mt-12 lg:mt-0 lg:-my-40">
            <div className="relative w-full max-w-[1200px] aspect-[550/735] lg:translate-x-10">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-contain object-right"
                sizes="(max-width: 1024px) 100vw, 80vw"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default IndustryChallenges;
