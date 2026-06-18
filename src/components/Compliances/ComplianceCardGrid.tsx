"use client";

import React from "react";
import Container from "@/components/Container/Container";

export interface ComplianceCard {
  icon: string;
  title: string;
  body: string;
  tag?: string;
}

export interface ComplianceCardGridProps {
  sectionLabel: string;
  title: string;
  intro: string;
  cards: ComplianceCard[];
  /** "dark" renders on #040404 background, "light" renders on white */
  theme?: "dark" | "light";
  /** Number of columns. Responsive — collapses on mobile automatically */
  columns?: 2 | 3 | 4;
}

const COLS_CLASS: Record<number, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

export default function ComplianceCardGrid({
  sectionLabel,
  title,
  intro,
  cards,
  theme = "dark",
  columns = 2,
}: ComplianceCardGridProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`w-full py-20 md:py-28 ${isDark ? "bg-[#040404]" : "bg-white"}`}
    >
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
            className={`font-medium leading-[1.1] tracking-[-0.04em] mb-4 ${isDark ? "text-white" : "text-[#040404]"}`}
            style={{
              fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif",
              fontSize: "clamp(24px,2.8vw,40px)",
            }}
          >
            {title}
          </h2>
          <p
            className={`text-[15px] md:text-[16px] leading-[1.65] tracking-[-0.02em] ${isDark ? "text-white/50" : "text-[#6F6F6F]"}`}
            style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
          >
            {intro}
          </p>
        </div>

        {/* Cards */}
        <div
          className={`grid gap-5 md:gap-6 ${COLS_CLASS[columns] ?? COLS_CLASS[2]}`}
        >
          {cards.map((card, i) => (
            <article
              key={i}
              className={`group flex flex-col gap-4 p-6 md:p-7 rounded-2xl border transition-all duration-300 ${
                isDark
                  ? "border-white/10 hover:border-[#ED1B24]/25 hover:bg-white/[0.04]"
                  : "border-[#DADADA] bg-[#FAFAFA] hover:border-[#ED1B24]/25 hover:bg-white hover:shadow-md"
              }`}
              style={isDark ? { background: "rgba(255,255,255,0.03)" } : undefined}
            >
              {/* Icon (emoji or number string) */}
              <span
                className={`text-[30px] leading-none select-none font-medium ${
                  isDark ? "text-white" : "text-[#040404]"
                }`}
                style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
                aria-hidden="true"
              >
                {card.icon}
              </span>

              {/* Title */}
              <h3
                className={`font-medium text-[16px] md:text-[17px] leading-snug tracking-[-0.03em] ${isDark ? "text-white" : "text-[#040404]"}`}
                style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
              >
                {card.title}
              </h3>

              {/* Body */}
              <p
                className={`text-[14px] leading-[1.7] tracking-[-0.01em] flex-1 ${isDark ? "text-white/50" : "text-[#6F6F6F]"}`}
                style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
              >
                {card.body}
              </p>

              {/* Optional tag */}
              {card.tag && (
                <span
                  className={`self-start text-[11px] font-medium px-3 py-1 rounded-full border tracking-wide ${
                    isDark
                      ? "text-white/60 border-white/10 bg-white/[0.05]"
                      : "text-[#3B3A3A] border-[#DADADA] bg-white"
                  }`}
                  style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
                >
                  {card.tag}
                </span>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
