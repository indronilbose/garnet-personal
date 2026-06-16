import React from "react";
import Container from "../Container/Container";

const HN = `"Helvetica Neue", Helvetica, Arial, sans-serif`;

interface OurMissionSectionProps {
  title?: string;
  overline?: string;
  discription?: (string | { text: string })[];
}

const OurMissionSection = ({ title, overline, discription }: OurMissionSectionProps) => {
  const displayOverline = overline || "Our Mission";
  const displayTitle = title || "Identity Security Without Compromise";
  
  const displayParagraphs = discription
    ? discription.map((d) => (typeof d === "string" ? d : (d?.text || "")))
    : [
        "At Garnet, our mission is to make every identity — human or machine — a source of trust rather than a source of risk. We believe that security and productivity are not opposites. That governance and agility can coexist. That organizations shouldn't have to choose between being protected and being effective.",
        "Our platform — spanning IGA, IAM, PAM, EPM, Secrets Management, MFA, SSO, Identity Orchestration, and capabilities purpose-built for AI Agents and OT/IoT environments — reflects that conviction in every feature, every workflow, and every line of code.",
        "We are here because the problem demanded it. And we will keep building because the stakes require it."
      ];

  return (
    <section className="bg-white w-full">
      <Container withGrid pt pb>
        {/* ── Overline ── */}
        <p className="font-helvetica font-normal text-[18px] md:text-[24px] leading-none tracking-[-0.05em] capitalize text-muted text-center m-0 mb-6 mx-auto w-full max-w-[200px] h-auto md:h-[29px] flex items-center justify-center">
          {displayOverline}
        </p>

        {/* ── Main heading ── */}
        <h2 className="font-helvetica font-medium text-[28px] md:text-[32px] lg:text-[40px] leading-tight md:leading-none tracking-[-0.05em] capitalize text-garnet text-center m-0 mb-10 mx-auto w-full max-w-[569px] h-auto md:h-[98px] flex items-center justify-center whitespace-pre-line">
          {displayTitle}
        </h2>

        {/* ── Mission body ── */}
        <div className="flex flex-col gap-5 w-full max-w-[899px] mx-auto min-h-0 md:min-h-[182px] justify-center">
          {displayParagraphs.map((para, idx) => (
            <p 
              key={idx}
              className="font-helvetica font-normal text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] tracking-[-0.05em] capitalize text-muted text-center m-0"
            >
              {para}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default OurMissionSection;
