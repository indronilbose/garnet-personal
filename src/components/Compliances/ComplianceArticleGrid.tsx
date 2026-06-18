"use client";

import React from "react";
import Container from "@/components/Container/Container";

export interface ComplianceArticle {
  num: string;
  title: string;
  desc: string;
  pills: string[];
}

export interface ComplianceArticleGridProps {
  sectionLabel: string;
  title: string;
  intro: string;
  articles: ComplianceArticle[];
}

export default function ComplianceArticleGrid({
  sectionLabel,
  title,
  intro,
  articles,
}: ComplianceArticleGridProps) {
  return (
    <section className="w-full bg-[#FAFAFA] py-20 md:py-28">
      <Container>
        {/* Section header */}
        <div className="max-w-[700px] mb-12 md:mb-14">
          <p
            className="text-[#ED1B24] text-[12px] font-medium tracking-[0.12em] uppercase mb-3"
            style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
          >
            {sectionLabel}
          </p>
          <h2
            className="text-[#040404] font-medium leading-[1.1] tracking-[-0.04em] mb-4"
            style={{
              fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif",
              fontSize: "clamp(24px,2.8vw,40px)",
            }}
          >
            {title}
          </h2>
          <p
            className="text-[#6F6F6F] text-[15px] md:text-[16px] leading-[1.65] tracking-[-0.02em]"
            style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
          >
            {intro}
          </p>
        </div>

        {/* Article cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {articles.map((art, i) => (
            <article
              key={i}
              className="group flex flex-col gap-4 p-6 md:p-7 rounded-2xl border border-[#DADADA] bg-white hover:border-[#ED1B24]/30 hover:shadow-md transition-all duration-300"
            >
              {/* Article number */}
              <div
                className="text-[#ED1B24] font-medium text-[20px] leading-none tracking-[-0.04em]"
                style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
              >
                {art.num}
              </div>

              {/* Title */}
              <h3
                className="text-[#040404] font-medium text-[15px] md:text-[16px] leading-snug tracking-[-0.03em]"
                style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
              >
                {art.title}
              </h3>

              {/* Description */}
              <p
                className="text-[#6F6F6F] text-[13px] leading-[1.65] tracking-[-0.01em] flex-1"
                style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
              >
                {art.desc}
              </p>

              {/* Module pills */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-[#F0F0F0]">
                {art.pills.map((pill, pi) => (
                  <span
                    key={pi}
                    className="text-[11px] font-medium text-[#3B3A3A] bg-[#F0F0F0] px-2.5 py-1 rounded-full tracking-wide group-hover:bg-[#ED1B24]/[0.08] group-hover:text-[#ED1B24] transition-colors"
                    style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
