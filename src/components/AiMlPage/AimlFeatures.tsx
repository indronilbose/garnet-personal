"use client";
import React from "react";
import ServiceAndSolutionsCard from "../ServiceAndSolutions/ServiceAndSolutionCard";
import Container from "../Container/Container";
import MobileViewCarousel from "../Carousel/MobileViewCarousel";
import { SERVICE } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {};

const heading = {
  title: "Key Features of Our AI & ML Solutions ",
  content: "We offer feature-rich solutions to deliver exceptional results.",
};

const featuresData = [
  {
    id: 1,
    icon: `${SERVICE}/custom-ai-solution-logo.svg`,
    title: "Custom AI Solutions",
    alt: "Custom AI Solutions",
    text: "Solutions that map your ideation and optimize efficiency",
  },
  {
    id: 2,
    icon: `${SERVICE}/scalable-solution.svg`,
    title: "Scalable Solutions",
    alt: "Scalable Solutions",
    text: "We create solutions that are scalable with your growing firm",
  },
  {
    id: 3,
    icon: `${SERVICE}/data-security.svg`,
    title: "Data Security & Privacy",
    alt: "Data Security & Privacy",
    text: "Rigorous security measures to protect your data",
  },
  {
    id: 4,
    icon: `${SERVICE}/proven-expertise.svg`,
    title: "Proven Expertise and Experience",
    alt: "Proven Expertise and Experience",
    text: "20+ years of experienced experts with a wealth of knowledge.",
  },
];

const AimlFeatures = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <ServiceAndSolutionsCard
          servicesData={featuresData}
          heading={heading}
        />
      </Container>
      <Container className="xl:hidden lg:hidden md:hidden">
        <SectionHeading
          heading={heading.title}
          desc={heading.content}
          centerText={true}
        />
        <MobileViewCarousel servicesData={featuresData} />
      </Container>
    </section>
  );
};

export default AimlFeatures;
