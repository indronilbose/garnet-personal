import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import AboutIcon from "../../../public/about-us/About-Icon.png";

type WisdomCard = {
  id?: string;
  title: string;
  body: string;
  quote?: string;
  closingBody?: string;
  closingbody?: string;
};

interface WisdomEarnedSectionProps {
  title?: React.ReactNode;
  paragraphs?: (React.ReactNode | { text: string })[];
  cards?: WisdomCard[];
  wisdomcards?: WisdomCard[];
}

const WisdomIcon = () => (
  <Image
    src={AboutIcon}
    alt=""
    aria-hidden="true"
    className="md-card__icon"
    width={30}
    height={30}
  />
);

const WisdomEarnedSection = ({ title, paragraphs, cards, wisdomcards }: WisdomEarnedSectionProps) => {
  const rawTitle = title || "Wisdom Earned In The Field";
  const displayTitle = typeof rawTitle === "string" ? rawTitle.replace(/\\n/g, "\n") : rawTitle;

  const displayParagraphs = paragraphs
    ? paragraphs.map((p) => {
        if (p && typeof p === "object" && "text" in p) {
          return p.text;
        }
        return p;
      })
    : [];

  const displayCards = wisdomcards || cards || [];

  return (
    <section className="relative w-full bg-white overflow-hidden">
      <Container withGrid pt pb={false} className="relative z-10">
        {/* ── Section heading ── */}
        <h2 className="font-helvetica font-medium text-[40px] leading-none tracking-[-0.05em] capitalize text-garnet m-0 mb-9 text-center mx-auto w-full max-w-[329px] h-[98px] flex items-center justify-center whitespace-pre-line">
          {displayTitle}
        </h2>

        {/* ── Introductory paragraphs ── */}
        <div className="flex flex-col gap-5 mb-[60px] w-full max-w-[899px] mx-auto min-h-[156px] justify-center">
          {displayParagraphs.map((para, index) => (
            <p
              key={index}
              className="font-helvetica font-normal text-[16px] leading-[26px] tracking-[-0.05em] capitalize text-muted text-center m-0"
            >
              {para}
            </p>
          ))}
        </div>
      </Container>

      {/* ── 6-card grid area (Full Width Background) ── */}
      <div className="relative w-full bg-garnet py-[80px] md:py-[120px] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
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
          <div className="grid grid-cols-3 max-[1150px]:grid-cols-2 max-[750px]:grid-cols-1 gap-10 justify-items-center">
            {displayCards.map((card, idx) => {
              const cardQuote = card.quote;
              const cardClosing = card.closingbody || card.closingBody;
              return (
                <div 
                  key={card.id || idx} 
                  className="flex flex-col items-start p-[30px] gap-[26px] bg-white w-full max-w-[430px] min-h-[450px] shadow-lg  "
                >
                  <WisdomIcon />
                  <div className="flex flex-col gap-[14px] w-full">
                    <h3 className="font-helvetica font-medium text-[22px] leading-none tracking-[-0.05em] text-garnet m-0 capitalize w-full max-w-[370px] md:h-[27px] flex items-center">
                      {card.title}
                    </h3>
                    <p className="font-helvetica font-normal text-[16px] leading-[26px] tracking-[-0.05em] capitalize text-muted m-0 w-full max-w-[370px] md:min-h-[182px]">
                      {card.body}
                    </p>

                    {/* ── Unique: red italic quote ── */}
                    {cardQuote && (
                      <p className="font-helvetica font-normal italic text-[16px] leading-[26px] tracking-[-0.05em] capitalize text-[#d0182b] m-0 w-full max-w-[370px] md:min-h-[100px]">
                        {cardQuote}
                      </p>
                    )}

                    {/* ── Unique: closing paragraph ── */}
                    {cardClosing && (
                      <p className="font-helvetica font-normal text-[16px] leading-[26px] tracking-[-0.05em] capitalize text-muted m-0 w-full max-w-[370px] md:min-h-[100px]">
                        {cardClosing}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
};

export default WisdomEarnedSection;
