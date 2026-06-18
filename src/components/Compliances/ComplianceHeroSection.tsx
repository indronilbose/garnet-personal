"use client";

import React from "react";
import Container from "@/components/Container/Container";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { SecondaryButton } from "@/components/buttons/SecondaryButton";

export interface HeroArticleRow {
  num: string;
  label: string;
  desc: string;
  tag: string;
}

export interface ComplianceHeroSectionProps {
  badge: string;
  titleBefore: string;
  titleHighlight: string;
  titleAfter?: string;
  subtitle: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
  cardTitle: string;
  articleRows: HeroArticleRow[];
}

export default function ComplianceHeroSection({
  badge,
  titleBefore,
  titleHighlight,
  titleAfter,
  subtitle,
  primaryBtnText,
  primaryBtnLink,
  secondaryBtnText,
  secondaryBtnLink,
  cardTitle,
  articleRows,
}: ComplianceHeroSectionProps) {
  return (
    <section
      className="relative w-full overflow-hidden min-h-screen"
      style={{
        background:
          "radial-gradient(73.47% 94.63% at 92.27% 0%, #ED1B24 0%, #040404 100%)",
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow */}
      <div
        className="absolute top-0 right-0 w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center,rgba(237,27,36,0.18) 0%,transparent 70%)",
          transform: "translate(30%,-30%)",
        }}
      />

      <Container className="relative z-10 pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ── Left ── */}
          <div className="flex flex-col gap-6 md:gap-8">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 w-fit">
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ED1B24] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ED1B24]" />
              </span>
              <span
                className="text-white/60 text-[13px] tracking-widest uppercase"
                style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
              >
                {badge}
              </span>
            </div>

            {/* Heading */}
            <h1
              className="text-white font-medium leading-[1.05] tracking-[-0.04em] m-0"
              style={{
                fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif",
                fontSize: "clamp(28px,3.6vw,52px)",
              }}
            >
              {titleBefore}{" "}
              <span className="text-[#ED1B24]">{titleHighlight}</span>
              {titleAfter ? ` ${titleAfter}` : ""}
            </h1>

            {/* Subtitle */}
            <p
              className="text-white/60 font-normal leading-[1.65] tracking-[-0.02em] max-w-[580px]"
              style={{
                fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif",
                fontSize: "clamp(14px,1.1vw,17px)",
              }}
            >
              {subtitle}
            </p>

            {/* CTA row */}
            <div className="flex flex-wrap items-center gap-3 mt-1">
              <PrimaryButton
                name={primaryBtnText}
                url={primaryBtnLink}
                width="max-content"
              />
              <SecondaryButton
                name={secondaryBtnText}
                url={secondaryBtnLink}
                className="border border-white/20 !bg-white/5 hover:!bg-white/10"
              />
            </div>
          </div>

          {/* ── Right: Article Coverage Card ── */}
          <div
            className="rounded-2xl border border-white/10 overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(16px)",
            }}
          >
            {/* Card header */}
            <div className="px-6 pt-6 pb-4 border-b border-white/10">
              <p
                className="text-white/70 text-[12px] font-medium tracking-widest uppercase"
                style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
              >
                {cardTitle}
              </p>
            </div>

            {/* Rows */}
            <div className="flex flex-col divide-y divide-white/[0.07]">
              {articleRows.map((row, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-white/[0.03] transition-colors"
                >
                  {/* Number box */}
                  <div
                    className="flex-shrink-0 min-w-[44px] h-[44px] rounded-xl flex items-center justify-center text-white font-medium text-[13px] border border-[#ED1B24]/25 px-2"
                    style={{
                      background: "rgba(237,27,36,0.10)",
                      fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif",
                    }}
                  >
                    {row.num}
                  </div>

                  {/* Label + desc */}
                  <div className="flex-1 min-w-0">
                    <span
                      className="block text-white text-[13px] font-medium leading-snug tracking-[-0.02em] capitalize"
                      style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
                    >
                      {row.label}
                    </span>
                    <span
                      className="block text-white/45 text-[12px] mt-0.5 leading-snug"
                      style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
                    >
                      {row.desc}
                    </span>
                  </div>

                  {/* Tag */}
                  <span
                    className="flex-shrink-0 text-[11px] font-medium text-[#ED1B24] border border-[#ED1B24]/20 px-2.5 py-1 rounded-full tracking-wide whitespace-nowrap"
                    style={{
                      background: "rgba(237,27,36,0.08)",
                      fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif",
                    }}
                  >
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom accent line */}
            <div
              className="h-px"
              style={{
                background:
                  "linear-gradient(to right,transparent,#ED1B24 50%,transparent)",
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
