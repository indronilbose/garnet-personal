"use client";

import React from "react";
import Image from "next/image";
import Container from "../Container/Container";
import { cn } from "@/lib/utils";

interface CardItem {
  title: string;
  description: string;
}

interface BlogFeatureCardsProps {
  title?: string;
  cards: CardItem[];
  bgImage?: boolean;
}

const BlogFeatureCards = ({ title, cards, bgImage = true }: BlogFeatureCardsProps) => {
  return (
    <section className={cn("relative w-full overflow-hidden", !bgImage && "bg-white")}>
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <Image 
            src="/home/section-bg.jpg" 
            alt="Background" 
            fill 
            className="object-cover" 
            priority
          />
        </div>
      )}
      <Container withGrid pt pb className={cn("relative z-10", bgImage ? "bg-transparent" : "bg-white")}>
        <div className="flex flex-col items-start px-5 md:px-20 max-w-[1241px] mx-auto py-16">
          {title && (
            <h3 className={cn(
              "text-[20px] font-medium leading-none tracking-[-0.05em] capitalize mb-10",
              bgImage ? "text-white" : "text-[#040404]"
            )}>
              {title}
            </h3>
          )}
          
          <div className="flex flex-col gap-6 w-full max-w-[1092px]">
            {cards.map((card, index) => (
              <div key={index} className="relative bg-white border border-[#E5E5E5] p-[30px] flex items-start gap-4 md:gap-6">
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#ED1B24]" />
                
                <div className="flex-shrink-0 pt-1">
                  <Image
                    src="/home/round-check-icon.svg"
                    alt="Check Icon"
                    width={30}
                    height={30}
                    className="object-contain"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <h4 className="text-[#040404] text-[16px] font-medium leading-[26px] tracking-[-0.05em] capitalize">
                    {card.title}
                  </h4>
                  <p className="text-[#6F6F6F] text-[16px] font-normal leading-[26px] tracking-[-0.05em] capitalize">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BlogFeatureCards;
