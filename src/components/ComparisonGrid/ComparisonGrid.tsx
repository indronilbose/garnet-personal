"use client";

import React from "react";
import { Check } from "lucide-react";
import Container from "../Container/Container";
import { parseLineBreaks } from "@/lib/parseLineBreaks";

interface CardData {
  header: string;
  points: (string | { text: string })[];
}

interface ComparisonGridProps {
  title: string;
  description: (string | { text: string })[] | string;
  cards?: CardData[];
}

const ComparisonGrid = ({
  title,
  description,
  cards = [],
}: ComparisonGridProps) => {
  const descriptions = Array.isArray(description)
    ? description.map((d: any) => typeof d === "string" ? d : (d?.text || ""))
    : description
      ? [typeof description === "string" ? description : (description as any).text || ""]
      : [];

  const gridColsClass =
    cards.length === 2 ? "lg:grid-cols-2" :
      cards.length === 3 ? "lg:grid-cols-3" :
        cards.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-2";

  return (
    <section className="bg-white lg:-mt-10 relative z-10 pb-10 md:pb-20">
      <Container withGrid pt pb className="relative">
        <div className="pt-5 pb-8 md:pt-12 px-5 text-center flex flex-col items-center mx-auto">
          <div className="w-full max-w-[499px] h-auto md:h-[98px] flex items-center justify-center">
            <h2
              className="text-[#040404] font-helvetica font-medium text-[28px] md:text-[32px] lg:text-[40px] leading-tight md:leading-none tracking-[-0.05em] capitalize m-0"
            >
              {parseLineBreaks(title)}
            </h2>
          </div>

          <div className="space-y-6 mt-6 w-full max-w-[969px] min-h-0 md:min-h-[312px] flex flex-col justify-center">
            {descriptions.map((text, index) => (
              <p
                key={index}
                className="text-[#6F6F6F] font-helvetica font-normal text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] tracking-[-0.05em] capitalize m-0"
              >
                {parseLineBreaks(text)}
              </p>
            ))}
          </div>
        </div>

        {cards.length > 0 && (
          <div className={`grid grid-cols-1 md:grid-cols-2 ${gridColsClass} gap-2 md:gap-2 w-full lg:w-[95%] mx-auto px-5 mb-10`}>
            {cards.map((card, index) => {
              const points = Array.isArray(card.points)
                ? card.points.map((p: any) => typeof p === "string" ? p : (p?.text || ""))
                : [];

              return (
                <div
                  key={index}
                  className="relative bg-white border border-border p-4 md:p-6 flex flex-col gap-3 group transition-all duration-300 hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)] h-full"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary" />

                  <h3
                    className="text-[#040404] leading-[1.05] tracking-[-0.05em] mt-2 text-[clamp(18px,1.8vw,22px)] font-[450]"
                  >
                    {parseLineBreaks(card.header)}
                  </h3>

                  <div className="space-y-0.5">
                    {points.map((point, pIndex) => (
                      <div key={pIndex} className="flex items-start gap-5">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center mt-1">
                          <Check className="w-2.5 h-2.5 text-primary stroke-[3.5px]" />
                        </div>
                        <p className="text-[#6F6F6F] text-[14px] leading-[1.6] font-light tracking-tight">
                          {parseLineBreaks(point)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
};

export default ComparisonGrid;