"use client";

import React from "react";
import { BrainCircuit, Cpu, UserRound, Users } from "lucide-react";
import Container from "../Container/Container";
import Image from "next/image";
import { parseLineBreaks } from "@/lib/parseLineBreaks";

interface CardItem {
  id?: string;
  title: string;
  subtitle: string;
  icon?: string | { url: string };
  Icon?: React.ComponentType<any>;
}

interface IdentityGridProps {
  heading?: string;
  cards?: CardItem[];
  hoverPattern?: string | { url: string };
  backgroundImage?: string | { url: string };
}

const defaultIdentities: CardItem[] = [
  {
    id: "human",
    title: "Human Identities",
    subtitle: "Employees, Admins, Vendors",
    Icon: UserRound,
  },
  {
    id: "machine",
    title: "Machine Identities",
    subtitle: "APIs, Services, Workloads",
    Icon: Cpu,
  },
  {
    id: "ai",
    title: "AI Identities",
    subtitle: "Bots And Autonomous Agents",
    Icon: BrainCircuit,
  },
  {
    id: "external",
    title: "External Identities",
    subtitle: "Partners And Customers",
    Icon: Users,
  },
];

export default function IdentityGrid({
  heading = "Built For Every Identity,\nAcross Every Environment.",
  cards = defaultIdentities,
  hoverPattern = "/home/card-hover-effect.png",
  backgroundImage = "/home/built-bg.jpg",
}: IdentityGridProps) {
  const hoverPatternUrl = typeof hoverPattern === "string" ? hoverPattern : (hoverPattern?.url || "/home/card-hover-effect.png");
  const bgUrl = typeof backgroundImage === "string" ? backgroundImage : (backgroundImage?.url || "/home/built-bg.jpg");

  return (
    <section 
      id="identity-grid" 
      className="relative bg-cover bg-center bg-no-repeat" 
      style={{ backgroundImage: `url('${bgUrl}')` }}
    >
      <Container withGrid pt pb noPadding>
        <div className="w-full flex flex-col items-center py-12 px-2 relative z-10">
          {/* Header Section */}
          <div className="text-center mb-12 md:mb-16">
            <h2 
              className="text-[#ffffff] capitalize text-center align-middle text-[28px] md:text-[32px] lg:text-[40px] font-medium leading-[1.1] md:leading-[100%] tracking-[-0.05em]"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                verticalAlign: "middle"
              }}
            >
              {parseLineBreaks(heading)}
            </h2>
          </div>

          {/* Grid Layout */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {cards.map((card, idx) => {
              const cardId = card.id || `card-${idx}`;
              const iconUrl = typeof card.icon === "string" ? card.icon : (card.icon?.url || "");

              return (
                <article
                  key={cardId}
                  className="group relative border-[#E5E5E5] flex flex-col transition-all duration-500 overflow-hidden bg-white hover:border-[#ED1B24]/20 box-border mx-auto w-full max-w-[328.75px] h-auto md:h-[169px] border-[1px] p-[20px] md:p-[30px] gap-[16px] md:gap-[26px]"
                >
                  {/* Background Pattern - Shown on hover */}
                  <div 
                    className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"
                  >
                    <Image
                      src={hoverPatternUrl}
                      alt="Hover pattern"
                      width={150}
                      height={150}
                      className="object-contain -translate-x-2 -translate-y-2"
                    />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex flex-col gap-[26px] h-full">
                    <div>
                      {card.Icon ? (
                        <card.Icon size={28} strokeWidth={1.5} className="text-[#ED1B24]" />
                      ) : iconUrl ? (
                        <div className="relative w-[28px] h-[28px] flex items-center justify-center">
                          <Image
                            src={iconUrl}
                            alt={card.title}
                            fill
                            className="object-contain"
                            style={{
                              filter:
                                "invert(18%) sepia(99%) saturate(7472%) hue-rotate(355deg) brightness(97%) contrast(112%)",
                            }}
                          />
                        </div>
                      ) : null}
                    </div>
                    
                    <div className="flex flex-col gap-1.5">
                      <h3 
                        className="text-[#040404] capitalize align-middle text-[18px] md:text-[22px] font-medium leading-[1.1] md:leading-[100%] tracking-[-0.05em] w-full max-w-[268.75px] min-h-0 md:min-h-[27px]"
                        style={{
                          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                          verticalAlign: "middle"
                        }}
                      >
                        {parseLineBreaks(card.title)}
                      </h3>
                      <p 
                        className="text-[#6F6F6F] capitalize align-middle text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[26px] tracking-[-0.05em]"
                        style={{
                          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                          verticalAlign: "middle"
                        }}
                      >
                        {parseLineBreaks(card.subtitle)}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
