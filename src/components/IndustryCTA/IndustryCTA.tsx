"use client";

import Image from "next/image";
import Container from "../Container/Container";
import { cn } from "@/lib/utils";
import { SecondaryButton } from "@/components/buttons/SecondaryButton";

interface IndustryCTAProps {
  backgroundImage: string;
  mobileBackgroundImage?: string;
  title: string;
  subtitle: string;
  buttonText?: string;
  className?: string;
  pt?: boolean;
  pb?: boolean;
}

export default function IndustryCTA({
  backgroundImage,
  mobileBackgroundImage,
  title,
  subtitle,
  buttonText = "Pick A Slot",
  className,
  pt = true,
  pb = true
}: IndustryCTAProps) {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/presales-garnet";

  return (
    <section className={cn("w-full bg-white", className)}>
      <Container withGrid noPadding pb={pb} pt={pt} className="px-0 md:px-0">
        <div className="relative w-full md:aspect-[1440/306] min-h-[300px] md:min-h-[220px] overflow-hidden group col-span-12 md:col-start-2 md:col-span-10">
          {/* Desktop Background */}
          <Image
            src={backgroundImage}
            alt={title}
            fill
            priority
            className={cn("object-cover object-center", mobileBackgroundImage && "hidden md:block")}
            sizes="100vw"
          />

          {/* Mobile Background (Optional) */}
          {mobileBackgroundImage && (
            <Image
              src={mobileBackgroundImage}
              alt={title}
              fill
              priority
              className="object-cover md:hidden"
              style={{ objectPosition: '65% 60%' }}
              sizes="100vw"
            />
          )}

          {/* Content Overlay */}
          <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 md:px-16 lg:px-16">
            <div className="max-w-[672px] w-full flex flex-col gap-2 md:min-h-[158px]">
              <h2
                className="text-white capitalize align-middle text-[28px] md:text-[32px] lg:text-[40px] font-medium leading-[1.1] md:leading-[100%] tracking-[-0.05em]"
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  verticalAlign: "middle"
                }}
              >
                {title}
              </h2>
              <p
                className="text-white capitalize align-middle w-full text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[26px] tracking-[-0.05em]"
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  verticalAlign: "middle"
                }}
              >
                {subtitle}
              </p>

              <div className="mt-4 md:mt-6">
                <SecondaryButton
                  name={buttonText}
                  url={calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/10"
                  icon={
                    <img
                      src="/home/slot-icon.svg"
                      alt="Slot Icon"
                      style={{ width: "16px", height: "16px" }}
                      className="flex-shrink-0"
                    />
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
