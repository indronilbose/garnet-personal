"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutUsBanner() {
  return (
    <section
      id="about-banner"
      className="relative w-full overflow-hidden"
      style={{ height: "clamp(380px, 48vw, 640px)" }}
    >
      {/* ── Background image ── */}
      <Image
        src="/about-us/about-Banner.png"
        alt="Built By Experts — Garnet Identity Security Platform"
        fill
        priority
        className="object-cover"
        style={{ objectPosition: "center center" }}
        sizes="100vw"
      />

      {/* ── Content layer (mirror of HeroSection pattern) ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div
          className="about-banner-text absolute pointer-events-auto
            left-[16px] right-[16px] top-[80px] max-w-[calc(100%-32px)]
            xs:left-[20px] xs:right-[20px] xs:top-[90px] xs:max-w-[calc(100%-40px)]
            md:left-[36px] md:right-auto md:top-[clamp(110px,12vw,190px)] md:max-w-[440px]
            lg:left-[clamp(40px,8.6vw,155px)] lg:max-w-[clamp(300px,38vw,600px)]"
        >
          {/* Headline */}
          <h1 className="text-white font-helvetica font-medium text-[clamp(22px,2.3vw,38px)] leading-[1.22] tracking-[-0.02em] m-0 capitalize">
            Built By Experts. Driven By Purpose. <br className="hidden sm:block" />
            Secured By Design.
          </h1>

          {/* Para 1 */}
          <p className="font-helvetica font-normal text-[clamp(14px,1.2vw,18px)] leading-[1.6] tracking-[-0.04em] capitalize text-white/65 mt-[clamp(12px,1.2vw,22px)] mb-0">
            Garnet Was Born From A Simple But Urgent Truth: The Identity
            Security Landscape Was Broken — And The People Who Understood It
            Best Were The Ones Most Frustrated By It.
          </p>

          {/* Para 2 */}
          <p className="font-helvetica font-normal text-[clamp(14px,1.2vw,18px)] leading-[1.6] tracking-[-0.04em] text-white/65 mt-[clamp(8px,0.8vw,14px)] mb-0">
            We Didn&apos;t Set Out To Build Another Cybersecurity Product. We
            Set Out To Fix What Existing Ones Couldn&apos;t — Or Wouldn&apos;t.
          </p>

          {/* CTA */}
          <div className="flex items-center flex-wrap mt-[clamp(16px,1.8vw,30px)]">
            <Link
              href="#"
              className="flex items-center gap-2 text-white rounded-[6px] transition-all duration-200 hover:opacity-90 bg-primary font-helvetica font-normal text-[clamp(14px,0.9vw,16px)] tracking-[-0.02em] px-[clamp(14px,1.3vw,24px)] py-[clamp(9px,0.7vw,13px)] no-underline"
            >
              Schedule A BFSI Security Review
              <span className="flex items-center justify-center rounded-sm w-[18px] h-[18px] bg-white/20 shrink-0">
                <Plus className="w-2.5 h-2.5 text-white stroke-[3px]" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator (bottom-right, same as HeroSection) ── */}
      <button
        aria-hidden="true"
        className="absolute right-[clamp(20px,2.5vw,40px)] bottom-[clamp(20px,3vw,50px)] w-7 h-7 rounded-[6px] bg-[#141414]/60 backdrop-blur-[6px] border border-white/10 flex flex-col items-center justify-center gap-1 cursor-pointer z-20"
      >
        {[0, 1, 2].map((i) => (
          <svg key={i} width="10" height="6" viewBox="0 0 12 7" fill="none">
            <path
              d="M1 1L6 6L11 1"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </button>
    </section>
  );
}
