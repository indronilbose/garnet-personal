"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/Container/Container";

export interface ComplianceSolution {
  title: string;
  desc: string;
  linkText: string;
  linkHref: string;
}

export interface ComplianceSolutionListProps {
  sectionLabel: string;
  title: string;
  intro: string;
  solutions: ComplianceSolution[];
}

export default function ComplianceSolutionList({
  sectionLabel,
  title,
  intro,
  solutions,
}: ComplianceSolutionListProps) {
  return (
    <section className="w-full relative py-20 md:py-28 overflow-hidden z-10 bg-white">
      {/* Background image overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/home/indenti-risk-bg.jpg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
      </div>

      <Container className="relative z-10">
        {/* Section header */}
        <div className="max-w-[700px] mb-12 md:mb-14">
          <p
            className="text-[#ED1B24] text-[12px] font-medium tracking-[0.12em] uppercase mb-3"
            style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
          >
            {sectionLabel}
          </p>
          <h2
            className="text-white font-medium leading-[1.1] tracking-[-0.04em] mb-4"
            style={{
              fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif",
              fontSize: "clamp(24px,2.8vw,40px)",
            }}
          >
            {title}
          </h2>
          <p
            className="text-white/50 text-[15px] md:text-[16px] leading-[1.65] tracking-[-0.02em]"
            style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
          >
            {intro}
          </p>
        </div>

        {/* Solution Cards list (full-width) */}
        <div className="flex flex-col gap-4">
          {solutions.map((sol, i) => {
            return (
              <div
                key={i}
                className="flex flex-row items-start gap-4 p-5 md:p-6 bg-white border border-[#DADADA] border-l-[3px] border-l-[#ED1B24] rounded-r-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <img
                  src="/about-us/tick-icon.svg"
                  alt=""
                  className="w-[30px] h-[30px] flex-shrink-0"
                  style={{ flexShrink: 0 }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                    <h3
                      className="font-helvetica font-medium text-[16px] md:text-[18px] leading-[22px] md:leading-[26px] tracking-[-0.05em] text-[#040404]"
                      style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
                    >
                      {sol.title}
                    </h3>
                  </div>
                  <p
                    className="font-helvetica font-normal text-[14px] md:text-[15px] leading-[20px] md:leading-[24px] tracking-[-0.03em] text-[#6F6F6F] mb-3"
                    style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
                  >
                    {sol.desc}
                  </p>
                  <Link
                    href={sol.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#ED1B24] text-[13px] font-medium tracking-[-0.01em] hover:text-[#B81D23] transition-colors group/link"
                    style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
                  >
                    {sol.linkText}
                    <span className="inline-block transition-transform group-hover/link:translate-x-1 ml-0.5"></span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
