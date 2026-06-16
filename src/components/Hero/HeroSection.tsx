
import React from "react";
import Image from "next/image";
import Link from "next/link";

type Props = {};

function LinkButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={[
        "relative inline-flex items-center justify-center",
        // Figma button: 114.88×35.9 (use rounded px values)
        "h-[36px] w-[115px]",
        "text-white/90 uppercase",
        "text-[16px] leading-[1] tracking-[-0.02em]",
        "md:text-[16px] xl:text-[16px]",
        "[font-family:Satoshi_Variable,Poppins,ui-sans-serif,system-ui,sans-serif]",
        "transition-colors duration-200 hover:text-white",
        // On small screens, keep a larger tap target while preserving the look
        "max-md:h-[44px] max-md:w-[160px]",
      ].join(" ")}
    >
      {children}
      <span className="pointer-events-none absolute left-0 top-0 h-[14px] w-[14px] border-l border-t border-white/70" />
      <span className="pointer-events-none absolute right-0 top-0 h-[14px] w-[14px] border-r border-t border-white/70" />
      <span className="pointer-events-none absolute left-0 bottom-0 h-[14px] w-[14px] border-b border-l border-white/70" />
      <span className="pointer-events-none absolute right-0 bottom-0 h-[14px] w-[14px] border-b border-r border-white/70" />
    </Link>
  );
}

const HeroSection = (props: Props) => {
  return (
    <section className="relative w-full overflow-hidden min-h-[560px] md:min-h-[760px] xl:h-[min(1088px,120vh)] xl:min-h-0 bg-background text-white">
      {/* Background image (Figma hero.png) */}
      <Image
        src="/hero/hero.png"
        alt="Assimilate landing page hero background"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_50%] md:object-center"
      />

      {/* Subtle readability overlay (keeps the left text legible on small screens) */}
      <div className="absolute inset-0 bg-black/25 md:bg-black/10" />

      {/* Content layer */}
      <div className="relative mx-auto w-full max-w-[1728px] xl:h-[min(1088px,100vh)]">
        {/* Desktop: positioned to match Figma offsets */}
        <div className="hidden xl:block">
          {/* One positioned wrapper prevents overlap when text wraps */}
          <div
            className="absolute left-[clamp(40px,10vw,179px)] top-[clamp(220px,32vh,488px)] max-w-[min(824px,calc(100vw-240px))]"
          >
            <h1 className="font-medium uppercase text-[clamp(36px,3.2vw,52px)] leading-[1.08] tracking-[-0.028em] font-helvetica">
              DEEPTECH PRECISION FOR HIGH-STAKES GLOBAL ENTERPRISES
            </h1>

            <p className="mt-6 max-w-[550px] uppercase text-[14px] leading-[1.25] text-white/80 font-helvetica">
              FROM EDGE-TO-CLOUD, WE EQUIP MISSION-CRITICAL SECTORS WITH AN AI-FIRST
              ARCHITECTURE TO SCALE TRANSPARENT, NET-ZERO ENTERPRISES.
            </p>

            <div className="mt-10">
              <LinkButton href="/contact-us">CONTACT US</LinkButton>
            </div>
          </div>

          {/* Bottom-right Subtract mark */}
          <Image
            src="/hero/Subtract.png"
            alt=""
            width={73}
            height={63}
            className="absolute right-[clamp(24px,4.5vw,77px)] bottom-[clamp(24px,12vh,171px)] select-none w-[73px] h-[63px]"
            priority
          />
        </div>

        {/* Mobile/Tablet: centered + responsive spacing */}
        <div className="xl:hidden">
          <div className="mx-auto flex min-h-[560px] max-w-screen-sm flex-col items-start justify-center px-5 pb-20 pt-[120px] md:min-h-[760px] md:px-10 md:pt-[140px]">
            <h1 className="max-w-[26ch] font-medium uppercase text-[clamp(26px,6.5vw,42px)] leading-[1.1] tracking-[-0.028em] font-helvetica">
              DEEPTECH PRECISION FOR HIGH-STAKES GLOBAL ENTERPRISES
            </h1>

            <p className="mt-6 max-w-[52ch] uppercase text-[12px] md:text-[14px] leading-[1.35] text-white/80 font-helvetica">
              FROM EDGE-TO-CLOUD, WE EQUIP MISSION-CRITICAL SECTORS WITH AN AI-FIRST
              ARCHITECTURE TO SCALE TRANSPARENT, NET-ZERO ENTERPRISES.
            </p>

            <div className="mt-10">
              <LinkButton href="/contact-us">REQUEST DEMO</LinkButton>
            </div>
          </div>

          <Image
            src="/hero/Subtract.png"
            alt=""
            width={73}
            height={63}
            className="absolute bottom-10 right-6 opacity-90 md:bottom-16 md:right-10 w-[73px] h-[63px] max-md:w-[56px] max-md:h-[49px]"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
