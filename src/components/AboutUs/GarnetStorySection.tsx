import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import TickIcon from "../../../public/about-us/tick-icon.svg";

const HN = `"Helvetica Neue", Helvetica, Arial, sans-serif`;

export interface ProblemCard {
  id?: string;
  text: string;
  fullWidth?: boolean;
}

interface GarnetStorySectionProps {
  problemCards?: ProblemCard[];
  problemcards?: ProblemCard[];
  linkingText?: string;
  linkingtext?: string;
  quote?: string;
  closingText?: string;
  closingtext?: string;
  bottombanner?: { url: string } | string;
}

const CheckIcon = () => (
  <Image
    src={TickIcon}
    alt=""
    aria-hidden="true"
    className="garnet-story__check-icon"
    width={30}
    height={30}
    style={{ flexShrink: 0 }}
  />
);

const GarnetStorySection: React.FC<GarnetStorySectionProps> = ({
  problemCards,
  problemcards,
  linkingText,
  linkingtext,
  quote,
  closingText,
  closingtext,
  bottombanner,
}) => {
  const displayCards = problemcards || problemCards || [];
  const displayLinkingText = linkingtext || linkingText || "";
  const displayClosingText = closingtext || closingText || "";
  const displayQuote = quote || "";
  const displayBanner = (typeof bottombanner === "object" ? bottombanner?.url : bottombanner) || "/about-us/about-us-banner-one.webp";

  return (
    <section className="bg-white lg:-mt-10 relative z-10">
      <div className="absolute inset-0 pointer-events-none" style={{ left: "-25px", width: "calc(100% + 50px)" }}>
        <Image
          src="/home/indenti-risk-bg.jpg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>
      <Container withGrid pt pb noPadding>
        <div className="px-5 md:px-16 lg:px-36">
          {/* ── Problem cards grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[10px] my-[28px]">
            {displayCards.map((card, index) => {
              const isLastOdd = index === displayCards.length - 1 && displayCards.length % 2 !== 0;
              const isFullWidth = card.fullWidth || isLastOdd;
              return (
                <div
                  key={card.id || index}
                  className={`flex flex-row items-center gap-[16px] md:gap-[26px] p-[14px] md:p-[18px] bg-white border border-border border-l-[3px] border-l-[#ed1b24] ${isFullWidth ? "md:col-span-2" : ""}`}
                >
                  <CheckIcon />
                  <p className="font-helvetica font-normal text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] tracking-[-0.05em] capitalize text-muted m-0">
                    {card.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* ── Linking paragraph ── */}
          <p className="font-helvetica font-normal text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] tracking-[-0.05em] capitalize text-[#FFFFFF] m-0 mb-5 max-w-[1005px] h-auto md:h-[52px] mt-[36px] flex items-center">
            {displayLinkingText}
          </p>

          {/* ── Founders quote ── */}
          <blockquote className="font-helvetica italic font-normal text-[20px] md:text-[26px] leading-tight md:leading-none tracking-[-0.05em] capitalize text-primary my-8 p-0 border-none max-w-[837px] h-auto md:h-[62px] flex items-center">
            &ldquo;{displayQuote}&rdquo;
          </blockquote>

          {/* ── Closing paragraphs ── */}
          <p className="font-helvetica font-normal text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] tracking-[-0.05em] capitalize text-[#FFFFFF] m-0 mb-5 max-w-[1029px] h-auto md:h-[78px] flex items-center">
            {displayClosingText}
          </p>
        </div>
      </Container>
      <div className="w-full">
        <div className="relative w-full overflow-hidden">
          <Image
            src={displayBanner}
            alt="Life at Garnet office environment"
            width={1410}
            height={500}
            className="w-full h-auto object-cover block"
            priority={false}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default GarnetStorySection;