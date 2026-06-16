"use client";
import React, { useEffect } from "react";
import Container from "../Container/Container";
import Image from "next/image";
import { HOME_HERO } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {};

const data = [
  {
    id: 1,
    icon: `${HOME_HERO}/icon-one.svg`,
    title: "Enabling Ideation to Production",
    alt: "Enabling Ideation to Production",
  },
  {
    id: 2,
    icon: `${HOME_HERO}/icon-two.svg`,
    title: "Design Thinking- Enabled Solutions",
    alt: "Design Thinking- Enabled Solutions",
  },
  {
    id: 3,
    icon: `${HOME_HERO}/icon-three.svg`,
    title: "High-Impact Accelerated MVP in 45 days",
    alt: "High-Impact Accelerated MVP in 45 days",
  },
  {
    id: 4,
    icon: `${HOME_HERO}/icon-four.svg`,
    title: "Tech Evangelists and Domain Experts for right GTM",
    alt: "Tech Evangelists and Domain Experts for the right GTM",
  },
];

const TitleTextIconPointerSection = (props: Props) => {
  return (
    <section
      className=""
      aria-labelledby="What-defines-Assimilate-technologies"
    >
      <Container className="flex flex-col items-center gap-2 md:gap-8 px-8 overflow-x-hidden mt-20">
        <SectionHeading
          heading="What Defines Assimilate Technologies"
          desc="Streamlined tech solutions solving real-world challenges, with
            unparalleled expertise."
          centerText={true}
        />

        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 md:gap-y-14 overflow-hidden">
          {data.map((item) => (
            <div
              key={item.id}
              className="w-full flex flex-col items-center gap-4 pt-4"
            >
              <Image
                src={item.icon}
                alt={item.alt}
                width={50}
                height={50}
                style={{ maxWidth: "100%", height: "auto" }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading="lazy"
              />
              <p className="text-paragraph/60 w-[90%] text-sm md:w-[85%] text-center hover:text-white transition-all duration-300">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TitleTextIconPointerSection;
