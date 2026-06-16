"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import Container from "../Container/Container";
import Marquee from "react-fast-marquee";
import { CORE_COMPANIES } from "@/utils/image-imports";

type Props = {
  title?: string;
};

type TabId = "core-services" | "operations" | "industrial";

const companyLogos = [
  { id: "samsung", src: "/corecompanies/companylogo/samsung.png", alt: "Samsung" },
  { id: "intel", src: "/corecompanies/companylogo/intel.png", alt: "Intel" },
  { id: "cisco", src: "/corecompanies/companylogo/cisco.png", alt: "Cisco" },
  { id: "google", src: "/corecompanies/companylogo/google.png", alt: "Google" },
  { id: "visa", src: "/corecompanies/companylogo/visa.png", alt: "Visa" },
  { id: "leica", src: "/corecompanies/companylogo/leica.png", alt: "Leica" },
  { id: "autodisc", src: "/corecompanies/companylogo/autodisc.png", alt: "Autodesk" },
];

const tabData: Record<
  TabId,
  {
    label: string;
    image: string;
    imageAlt: string;
    points: { title: string; desc: string }[];
  }
> = {
  "core-services": {
    label: "Intelligent Engineering & Core Services",
    image: "/corecompanies/companylogo/coreservice.svg",
    imageAlt: "Intelligent engineering core services diagram",
    points: [
      {
        title: "AI and Data Engineering",
        desc: "Automating data pipelines and integrating advanced AI models to drive business excellence and innovation."
      },
      {
        title: "Advanced Analytics and Insights",
        desc: "Transforming complex datasets into actionable intelligence through predictive modeling and real-time visualization."
      },
      {
        title: "Enterprise Software and ERP Re-Architecture",
        desc: "Modernizing legacy systems with scalable, cloud-native architectures to enhance operational efficiency."
      },
      {
        title: "Managed Systems and Reliability Engineering",
        desc: "Ensuring 24/7 uptime and peak performance through proactive monitoring and robust infrastructure management."
      },
    ],
  },
  operations: {
    label: "Intelligent Operations Platforms and IP",
    image: "/corecompanies/companylogo/operationplateform.png",
    imageAlt: "Intelligent operations platforms and IP diagram",
    points: [
      {
        title: "Genelytics",
        desc: "Our flagship generative AI engine synthesizes multi-source data into contextual executive-ready insights in real-time."
      },
      {
        title: "CallOps",
        desc: "An AI-lead communication orchestration layer combining voice intelligence, sentiment analysis, and automation."
      },
      {
        title: "Kuulie Rate Engine",
        desc: "A high-precision logistics logic engine built to automate complex pricing, and financial modeling at scale."
      },
      {
        title: "Converge Identity",
        desc: "Our decentralized identity and access framework built on compliance and zero-trust security for enterprises."
      }
    ],
  },
  industrial: {
    label: "Intelligent Industrial Solutions",
    image: "/corecompanies/companylogo/industrialsolution.png",
    imageAlt: "Intelligent industrial solutions diagram",
    points: [
      {
        title: "Nizora",
        desc: "An urban intelligence platform that syncs urban sensors and data feeds into one unified municipal command center."
      },
      {
        title: "Next-Gen Warehouse Management",
        desc: "AI-driven warehouse orchestration enabling dynamic inventory intelligence, space utilization, and automating operations."
      },
      {
        title: "Precision Fleet Management",
        desc: "Telematics and predictive maintenance to optimize fleet performance, safety, and lifecycle efficiency in real time."
      }
    ],
  },
};

const Companies = ({ title }: Props) => {
  const [activeTab, setActiveTab] = useState<TabId>("core-services");
  const logos = useMemo(() => companyLogos, []);
  const content = tabData[activeTab];

  return (
    <section className="relative -mt-8 bg-white pb-1 md:-mt-12 xl:-mt-16">
      <h2 className="sr-only">{title || "Companies We Work With"}</h2>
      <Container className="max-w-[1728px] px-3 md:px-6 xl:px-0">
        {/* Outer rounded section (Figma: 1370 wide, centered in 1728 => 179px side margins) */}
        <div
          className={[
            "mx-auto w-full max-w-[1370px] rounded-t-[28px] md:rounded-t-[40px] xl:rounded-t-[50px]",
            "bg-[linear-gradient(180deg,#E4EEF7_0%,#FFFFFF_100%)]",
            "px-4 pt-8 pb-4 md:px-10 md:pt-12 md:pb-6 xl:px-[77px] xl:pt-[78px] xl:pb-8",
          ].join(" ")}
        >
          {/* Top company strip (Figma: 1216 × 320, centered in 1728 => 256px side margins) */}
          <div
            className={[
              "mx-auto w-full max-w-[1216px] overflow-hidden border-0 outline-none ring-0 shadow-none bg-transparent rounded-none",
              "md:h-[160px]",
              "h-[100px]",
            ].join(" ")}
          >
            <div className="flex h-full w-full items-center">
              <Marquee
                gradient={true}
                gradientColor="rgb(228, 238, 247)"
                speed={24}
                pauseOnHover
                className="h-full !w-full"
                style={{ width: "100%" }}
              >
                {logos.concat(logos).map((logo, idx) => (
                  <div
                    key={`${logo.id}-${idx}`}
                    className="mx-10 flex h-full items-center justify-center"
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      // Figma: 61 × 32.17
                      width={61}
                      height={32}
                      className="h-[32px] w-[61px] object-contain opacity-[0.9]"
                    />
                  </div>
                ))}
              </Marquee>
            </div>
          </div>

          {/* Main content panel */}
          <div className="mt-2 rounded-[24px] bg-[#dbe4ee]/85 px-4 pt-8 pb-8 md:mt-4 md:px-8 md:pt-10 md:pb-10 xl:mt-4 xl:rounded-[32px] xl:px-10 xl:pt-12 xl:pb-12">
            <h2 className="text-[#141A22] text-2xl md:text-3xl lg:text-5xl font-medium leading-[1.1] [font-family:Satoshi_Variable,Poppins,ui-sans-serif,system-ui,sans-serif]">
              Our Core
              <br />
              Competencies and IP
            </h2>

            {/* Tabs (target 1000 x 45.98) */}
            <div className="mt-8 flex w-full max-w-[1000px] items-center gap-2 overflow-x-auto pb-4 md:flex-row md:overflow-visible md:pb-0 no-scrollbar">
              <div className="flex gap-2 min-w-max">
                {(Object.keys(tabData) as TabId[]).map((tabId) => {
                  const tab = tabData[tabId];
                  const isActive = activeTab === tabId;
                  return (
                    <button
                      key={tabId}
                      onClick={() => setActiveTab(tabId)}
                      className={[
                        "h-[40px] md:h-[46px] rounded-full px-4 text-[10px] md:text-sm whitespace-nowrap",
                        "border border-[#3c4654]/35 transition-colors",
                        "[font-family:Satoshi_Variable,Poppins,ui-sans-serif,system-ui,sans-serif]",
                        isActive
                          ? "bg-white/55 text-[#111827]"
                          : "bg-transparent text-[#3b4655] hover:bg-white/40",
                      ].join(" ")}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 md:mt-8 grid grid-cols-1 gap-8 rounded-[20px] bg-[#e8eef5]/95 p-5 md:p-8 xl:grid-cols-[1fr_360px] xl:items-center xl:gap-10 xl:pt-10 xl:px-10 xl:pb-0">
              <div className="space-y-5 md:space-y-6">
                {content.points.map((point) => (
                  <div key={point.title} className="flex items-start gap-3">
                    <Image
                      src={`${CORE_COMPANIES}/validationicon.png`}
                      alt="Checkmark"
                      width={16}
                      height={16}
                      className="mt-1 shrink-0"
                    />
                    <div>
                      <h3 className="text-sm md:text-base font-medium text-[#151c28] [font-family:Satoshi_Variable,Poppins,ui-sans-serif,system-ui,sans-serif]">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-xs md:text-sm leading-[1.4] text-[#4c5666] [font-family:Satoshi_Variable,Poppins,ui-sans-serif,system-ui,sans-serif]">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center xl:justify-end mt-4 xl:mt-0 pb-4 xl:pb-0">
                <Image
                  src={content.image}
                  alt={content.imageAlt}
                  width={360}
                  height={260}
                  className="h-auto w-full max-w-[280px] md:max-w-[360px] object-contain"
                />
              </div>
            </div>

          </div>
        </div>

      </Container>
    </section>
  );
};

export default Companies;
