import React from "react";
import Image from "next/image";
import Container from "../Container/Container";
import Marquee from "react-fast-marquee";
import { parseLineBreaks } from "@/lib/parseLineBreaks";

const pillars = [
  {
    id: "s1",
    title: "Identity And Access",
    problem: "Uncontrolled Access And Identity Sprawl",
    items: [
      "Human, Machine, And AI Identities",
      "Authentication (SSO, MFA)",
      "Access Across Cloud, SaaS, And On-Prem",
    ],
    image: "/s-images/s1.png",
  },
  {
    id: "s2",
    title: "Privilege And Secrets",
    problem: "Excess Privileges And Exposed Credentials",
    items: [
      "Privileged Accounts And Roles",
      "Just-In-Time Access",
      "Secrets, Tokens, And Credentials",
    ],
    image: "/s-images/s2.png",
  },
  {
    id: "s3",
    title: "Visibility And Risk Intelligence",
    problem: "Blind Spots And Undetected Threats",
    items: [
      "Identity Activity And Behavior",
      "Risk Detection And Scoring",
      "Hidden Access Paths And Anomalies",
    ],
    image: "/s-images/s3.png",
  },
  {
    id: "s4",
    title: "A Single Intelligent Platform",
    problem: "Secures All Identities",
    items: [
      "Unifies IAM, IGA, PAM, And Risk",
      "Real-Time Visibility And Control",
      "Automated Governance And Response",
    ],
    image: "/s-images/s4.png",
  },
];

const CheckIcon = () => (
  <img
    src="/home/right-sign.svg"
    alt="Checkmark"
    className="flex-shrink-0 mt-1 w-[5.5px] h-[3.5px] rotate-0 opacity-100"
  />
);

interface PillarItem {
  id?: string;
  title: string;
  problem: string;
  items: (string | { text: string })[];
  image: string | { url: string };
}

interface FragmentationSectionProps {
  heading?: string;
  description?: string;
  pillars?: PillarItem[];
  backgroundImage?: string;
  bottomImage?: string;
}

const defaultPillars: PillarItem[] = [
  {
    id: "s1",
    title: "Identity And Access",
    problem: "Uncontrolled Access And Identity Sprawl",
    items: [
      "Human, Machine, And AI Identities",
      "Authentication (SSO, MFA)",
      "Access Across Cloud, SaaS, And On-Prem",
    ],
    image: "/s-images/s1.png",
  },
  {
    id: "s2",
    title: "Privilege And Secrets",
    problem: "Excess Privileges And Exposed Credentials",
    items: [
      "Privileged Accounts And Roles",
      "Just-In-Time Access",
      "Secrets, Tokens, And Credentials",
    ],
    image: "/s-images/s2.png",
  },
  {
    id: "s3",
    title: "Visibility And Risk Intelligence",
    problem: "Blind Spots And Undetected Threats",
    items: [
      "Identity Activity And Behavior",
      "Risk Detection And Scoring",
      "Hidden Access Paths And Anomalies",
    ],
    image: "/s-images/s3.png",
  },
  {
    id: "s4",
    title: "A Single Intelligent Platform",
    problem: "Secures All Identities",
    items: [
      "Unifies IAM, IGA, PAM, And Risk",
      "Real-Time Visibility And Control",
      "Automated Governance And Response",
    ],
    image: "/s-images/s4.png",
  },
];

export default function FragmentationSection({
  heading = "To Fix Identity Risk,\nFix Fragmentation",
  description = "Disconnected Tools Create Fragmented Visibility, Inconsistent Control, And Hidden Risk. Garnet Brings Identity, Access, And Intelligence Together, For The Security To Work As One.",
  pillars = defaultPillars,
  backgroundImage = "/home/indenti-risk-bg.jpg",
  bottomImage = "/home/indenti-risk-bg-2.jpg",
}: FragmentationSectionProps) {
  return (
    <section id="fragmentation-section" className="relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none left-[-25px] w-[calc(100%+50px)]">
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Content layer */}
      <div className="relative z-10">
        <Container withGrid noPadding className="!max-w-[1680px] px-[40px] mx-auto">
          <div className="w-full flex flex-col items-center">
            <header className="flex flex-col items-center text-center px-6 md:px-10 mb-8 md:mb-12 pt-12 md:pt-[100px]">
              <h2 className="mb-4 md:mb-3 capitalize text-center text-[#FFFFFF] align-middle text-[32px] md:text-[40px] font-medium leading-[1.2] md:leading-[1] tracking-[-0.05em]">
                {parseLineBreaks(heading)}
              </h2>
              <p className="max-w-[700px] capitalize text-center text-white/60 align-middle text-[16px] md:text-[24px] font-normal leading-[1.4] md:leading-[1] tracking-[-0.05em]">
                {parseLineBreaks(description)}
              </p>
            </header>
          </div>
        </Container>

        {/* Pillars Marquee */}
        <div className="w-full pb-16">
          <Marquee
            gradient={false}
            speed={60}
            direction="left"
            pauseOnHover={true}
          >
            {pillars.map((pillar, idx) => {
              const imgUrl = typeof pillar.image === "string" ? pillar.image : (pillar.image?.url || "");
              const pItems = pillar.items.map((item) => typeof item === "string" ? item : item.text);
              const pId = pillar.id || `pillar-${idx}`;

              return (
                <article
                  key={pId}
                  className="flex flex-row bg-white rounded-sm overflow-hidden group cursor-pointer mx-[15px] shrink-0 shadow-sm w-[710px] h-[252px]"
                >
                  {/* Illustration Area */}
                  <div className="w-[252px] h-full shrink-0 flex items-center justify-center overflow-hidden bg-[#FAFAFA]">
                    <div className="relative w-full h-full transition-transform duration-500 group-hover:scale-105">
                      <Image
                        src={imgUrl}
                        alt={`${pillar.title} illustration`}
                        fill
                        className="object-contain"
                        sizes="252px"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col pl-10 pr-[30px] py-6 justify-center flex-1">
                    <h3 className="text-[#040404] mb-2 capitalize align-middle text-[22px] font-medium leading-[1] tracking-[-0.05em]">
                      {parseLineBreaks(pillar.title)}
                    </h3>
                    <p className="text-[#6F6F6F] mb-6 capitalize align-middle text-[16px] font-medium leading-[1] tracking-[-0.05em]">
                      {parseLineBreaks(pillar.problem)}
                    </p>

                    <ul className="flex flex-col gap-4">
                      {pItems.map((item, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="flex items-start gap-3 text-[#6F6F6F]"
                        >
                          <div className="mt-1 flex-shrink-0">
                            <CheckIcon />
                          </div>
                          <span className="capitalize align-middle text-[16px] font-normal leading-[26px] tracking-[-0.05em]">
                            {parseLineBreaks(item)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </Marquee>
        </div>

        <Container withGrid noPadding className="!max-w-[1680px] mx-auto pb-8 md:pb-20">
          <div className="w-full flex flex-col items-center">
            {/* Bottom Unified Image */}
            <div className="w-full relative mt-2 flex justify-center">
              <Image
                src={bottomImage}
                alt="Unified Security Platform Architecture"
                width={1409}
                height={76}
                className="w-full object-contain"
                sizes="(max-width: 1409px) 100vw, 1409px"
                priority={false}
              />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
