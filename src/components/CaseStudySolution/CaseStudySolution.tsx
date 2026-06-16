"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import Container from "../Container/Container";

interface SolutionCard {
  title: string;
  text?: string;
  value?: string;
  highlight?: boolean;
}

interface CaseStudySolutionProps {
  subtitle?: string;
  title: string;
  description: string;
  cards: SolutionCard[];
}

const CaseStudySolution = ({
  subtitle,
  title,
  description,
  cards,
}: CaseStudySolutionProps) => {
  return (
    <section className="bg-white">
      <Container withGrid pt pb className="relative">
        {/* Header */}
        <div className="mb-4 md:mb-4 px-0 pt-2">
          <p className="text-[#6F6F6F] text-sm md:text-base font-light tracking-wide">
            {subtitle}
          </p>
          <h2
            className="text-[#040404] leading-[0.90] tracking-[-0.05em] mb-2"
            style={{
              fontSize: "clamp(20px, 1.5vw, 22px)",
              fontWeight: 450,
              maxWidth: "600px",
            }}
          >
            {title}
          </h2>
          <p className="text-[#6F6F6F] text-[13px] leading-[1.8] font-light tracking-tight">
            {description}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 pb-2">
          {cards.map((card, cardIndex) => (
            <div
              key={cardIndex}
              className={cn(
                "relative bg-white border border-[#DADADA] p-6 flex gap-5 group transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)]",
                card.highlight ? "flex-col items-start" : "items-center",
              )}
            >
              {/* Red left accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#ED1B24]" />

              {/* Icon or Value */}
              <div className="flex-shrink-0">
                {card.highlight && card.value ? (
                  <div className="text-[#ED1B24] text-2xl md:text-3xl font-bold tracking-tighter leading-none">
                    {card.value}
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-[#ED1B24] flex items-center justify-center">
                    <Check className="w-3 h-3 text-[#ED1B24] stroke-[3px]" />
                  </div>
                )}
              </div>

              {/* Text Content */}
              <div className="flex flex-col gap-1">
                <h3 className="text-[#040404] text-[13px] md:text-[14px] font-medium tracking-tight leading-snug">
                  {card.title}
                </h3>
                <p className="text-[#6F6F6F] text-[11px] font-light leading-[1.5] tracking-normal">
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CaseStudySolution;
