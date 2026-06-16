"use client";
import React from "react";
import { SOLUTION } from "@/utils/image-imports";

import ServiceAndSolutionsCard from "@/components/ServiceAndSolutions/ServiceAndSolutionCard";
import Container from "@/components/Container/Container";
import MobileViewCarousel from "@/components/Carousel/MobileViewCarousel";
import SectionHeading from "@/components/HeadingComponent/SectionHeading";

type Props = {};

const heading = {
  title: "Solutions To Accelerate Your Growth",
  content:
    "Our extensive range of services ensures your brand stands out and thrives in the digital landscape",
};

const featuresData = [
  {
    id: 1,
    icon: `${SOLUTION}/icon-one.svg`,
    title: "Making you a Brand",
    alt: "Making you a Brand",
    text: "We craft a unique brand identity to transform your vision into a powerful, recognizable presence",
  },
  {
    id: 2,
    icon: `${SOLUTION}/icon-two.svg`,
    title: "Defining and Implementing your Marketing Strategy",
    alt: "Defining and Implementing your Marketing Strategy",
    text: "Speed up your project timelines with rapid prototyping and deployment. Reduce development efforts and optimise resource bandwidth",
  },
  {
    id: 3,
    icon: `${SOLUTION}/icon-three.svg`,
    title: "Getting you up on Search Engines",
    alt: "Getting you up on Search Engines",
    text: "Streamline operations and drive growth without extensive coding knowledge, ensuring your applications stay ahead of the curve.",
  },
  {
    id: 4,
    icon: `${SOLUTION}/icon-four.svg`,
    title: "Affiliate Marketing",
    alt: "Affiliate Marketing",
    text: "Integrate your low-code applications with existing systems for a unified experience.",
  },
  {
    id: 5,
    icon: `${SOLUTION}/icon-five.svg`,
    title: "Video Production",
    alt: "Video Production",
    text: "Engage audiences with immersive, value-driven videos",
  },
  {
    id: 6,
    icon: `${SOLUTION}/icon-six.svg`,
    title: "Email Marketing",
    alt: "Email Marketing",
    text: "Build and maintain strong customer relationships",
  },
];

const DigitalMarketingSolutionCard = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <ServiceAndSolutionsCard
          servicesData={featuresData}
          heading={heading}
        />
      </Container>
      <div className="xl:hidden lg:hidden md:hidden my-16">
        <Container>
        <SectionHeading
          heading={heading.title}
          desc={heading.content}
          centerText={true}
        />
          <MobileViewCarousel servicesData={featuresData} />
        </Container>
      </div>
    </section>
  );
};

export default DigitalMarketingSolutionCard;
