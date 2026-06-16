import React from "react";
import Image from "next/image";
import Container from "../Container/Container";

type Props = {
  image: string;
  title: string;
  effectiveDate: string;
  lastRevised: string;
  version: string;
  alt?: string;
};

const LegalBanner = ({
  image,
  title,
  effectiveDate,
  lastRevised,
  version,
  alt = "Banner Image",
}: Props) => {
  return (
    <section className="relative w-full h-[520px] lg:h-[610px] xl:h-[710px] overflow-hidden bg-[#040404]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />
      </div>

      {/* Content */}
      <Container withGrid className="relative z-20 h-full flex items-center pt-24 md:pt-0">
        <div className="w-full sm:w-[85%] md:w-[75%] lg:w-[65%] max-w-[800px] animate-in fade-in slide-in-from-left-8 duration-1000">
          
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="w-8 h-[1px] bg-white/60"></div>
            <span className="text-white/80 uppercase tracking-[0.2em] text-[12px] md:text-[14px] font-medium font-helvetica">
              LEGAL
            </span>
          </div>

          <h1 className="text-white font-serif font-bold leading-[1.1] text-[48px] sm:text-[56px] md:text-[72px] tracking-tight capitalize align-middle mb-10 md:mb-12">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-12 gap-y-6 text-white font-helvetica">
            <div className="flex flex-col gap-1.5">
              <span className="text-[14px] md:text-[16px] font-medium text-white">Effective Date</span>
              <span className="text-[13px] md:text-[15px] text-white/70">{effectiveDate}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[14px] md:text-[16px] font-medium text-white">Last Revised</span>
              <span className="text-[13px] md:text-[15px] text-white/70">{lastRevised}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[14px] md:text-[16px] font-medium text-white">Version</span>
              <span className="text-[13px] md:text-[15px] text-white/70">{version}</span>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default LegalBanner;
