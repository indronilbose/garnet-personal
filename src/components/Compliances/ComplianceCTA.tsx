"use client";

import React from "react";
import Container from "@/components/Container/Container";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";

export interface ComplianceCTAProps {
  title: string;
  subtitle: string;
  btnText: string;
  btnHref: string;
}

export default function ComplianceCTA({
  title,
  subtitle,
  btnText,
  btnHref,
}: ComplianceCTAProps) {
  return (
    <section
      className="w-full relative overflow-hidden py-20 md:py-28"
      style={{
        background:
          "radial-gradient(55.96% 278.8% at 37.85% 50%, #ED1B24 0%, #040404 100%)",
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center gap-5 max-w-[640px] mx-auto">
          <h2
            className="text-white font-medium leading-[1.1] tracking-[-0.04em]"
            style={{
              fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif",
              fontSize: "clamp(26px,3vw,44px)",
            }}
          >
            {title}
          </h2>
          <p
            className="text-white/70 text-[15px] md:text-[17px] leading-[1.65] tracking-[-0.02em]"
            style={{ fontFamily: "'Helvetica Neue',Helvetica,Arial,sans-serif" }}
          >
            {subtitle}
          </p>
          <div className="mt-2">
            <PrimaryButton name={btnText} url={btnHref} width="max-content" />
          </div>
        </div>
      </Container>
    </section>
  );
}
