"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { parseLineBreaks } from "@/lib/parseLineBreaks";

interface HeroSectionProps {
  title?: string;
  description?: string;
  backgroundImage?: string;
  buttons?: { link: string; btntext: string }[];
}

export default function HeroSection({
  title = "Stay Ahead Of Identity \n Threats With Garnet",
  description = "It Delivers AI-Powered Insights To Detect Risks Early, Control Access, And Eliminate Identity Blind Spots.",
  backgroundImage = "/home/Header bg 22x.jpg",
  buttons = [
    { link: "/request-demo", btntext: "Request Demo" },
    { link: "/why-converged-identity", btntext: "Explore The Platform" }
  ]
}: HeroSectionProps) {
  return (
    <section
      id="hero-section"
      className="relative w-full overflow-hidden"
      style={{
        /*
          Full viewport height on all screen sizes.
          The background image (object-cover) will scale to fill.
        */
        height: "100vh",
        minHeight: "500px",
      }}
    >
      {/* Background — new home-hero.png */}
      <Image
        src={backgroundImage}
        alt="Garnet AI Identity Platform — hero visual"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Content overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none">

        {/* Text content — positioned below the star */}
        <div
          className="hero-text-container absolute pointer-events-auto
            left-[20px] right-[20px] top-[180px] max-w-[calc(100%-40px)]
            xs:left-[24px] xs:right-[24px] xs:top-[240px] xs:max-w-[calc(100%-48px)]
            md:left-[40px] md:right-auto md:top-[clamp(280px,34vw,420px)] md:max-w-[calc(100%-80px)]
            lg:left-[clamp(75px,10vw,135px)] lg:top-[62vh] lg:max-w-[clamp(360px,38vw,520px)]
            xl:left-[clamp(75px,10vw,135px)] xl:top-[62vh] xl:max-w-[clamp(400px,36vw,540px)]
            min-[1436px]:left-[clamp(50px,10.32vw,185px)] min-[1436px]:top-[clamp(295px,35.08vw,520px)] min-[1436px]:max-w-[clamp(380px,35vw,561px)]
            2xl:top-[clamp(600px,35.08vw,600px)]"
        >
          <h1
            className="text-white font-medium leading-[1.1] md:leading-[100%] tracking-[-0.05em] m-0 capitalize align-middle
              text-[28px] md:text-[36px] lg:text-[30px] xl:text-[32px] min-[1436px]:text-[40px]"
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 500,
              verticalAlign: "middle"
            }}
          >
            {parseLineBreaks(title)}
          </h1>

          <p
            className="font-normal leading-[1.2] md:leading-[100%] tracking-[-0.05em] capitalize text-white/60
              max-w-[clamp(300px,29.15vw,561px)] mt-[clamp(10px,1vw,18px)] align-middle
              text-[16px] md:text-[20px] lg:text-[18px] xl:text-[19px] min-[1436px]:text-[24px]"
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 400,
              verticalAlign: "middle"
            }}
          >
            {parseLineBreaks(description)}
          </p>

          <div className="flex items-center gap-3 flex-wrap mt-[clamp(16px,1.5vw,32px)] lg:mt-[clamp(14px,2vh,28px)] min-[1436px]:mt-[clamp(20px,2.08vw,40px)]">
            {buttons.map((btn, index) => {
              if (index === 0) {
                return (
                  <PrimaryButton
                    key={index}
                    name={btn.btntext}
                    url={btn.link}
                    width="max-content"
                  />
                );
              }
              return (
                <Link key={index} href={btn.link}>
                  <Button
                    className="bg-garnet/60 border border-[#313131] text-white hover:bg-white/10 rounded-[6px] h-[39px] px-5 capitalize flex items-center justify-center
                      lg:h-[35px] lg:text-[14px] min-[1436px]:h-[39px] min-[1436px]:text-[16px]"
                    style={{
                      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                      fontWeight: 400,
                      lineHeight: "100%",
                      letterSpacing: "-0.05em",
                      verticalAlign: "middle"
                    }}
                  >
                    {btn.btntext}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}