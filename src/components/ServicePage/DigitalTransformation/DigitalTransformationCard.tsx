"use client";
import React from "react";
import ServiceAndSolutionsCard from "@/components/ServiceAndSolutions/ServiceAndSolutionCard";
import Container from "@/components/Container/Container";
import MobileViewCarousel from "@/components/Carousel/MobileViewCarousel";
import { SOLUTION } from "@/utils/image-imports";
import SectionHeading from "@/components/HeadingComponent/SectionHeading";
type Props = {};

const heading = {
  title: "Your Roadmap To Enterprise Success",
  content:
    "We offer a comprehensive suite of services to design, develop, and implement a customized digital transformation plan that fuels business growth",
};

const featuresData = [
  {
    id: 1,
    icon: `${SOLUTION}/digital-icon-one.svg`,
    title: "Digital Transformation Strategy",
    alt: "Digital Transformation Strategy",
    text: "Craft a winning roadmap aligned with your unique goals",
  },
  {
    id: 2,
    icon: `${SOLUTION}/digital-icon-two.svg`,
    title: "Digital Transformation Consulting",
    alt: "Digital Transformation Consulting",
    text: "Benefit from expert guidance at every stage of your digital journey",
  },
  {
    id: 3,
    icon: `${SOLUTION}/digital-icon-three.svg`,
    title: "AI and Automation",
    alt: "AI and Automation",
    text: "Harness AI's power to streamline processes and boost efficiency.",
  },
  {
    id: 4,
    icon: `${SOLUTION}/digital-icon-four.svg`,
    title: "Digital Applications",
    alt: "Digital Applications",
    text: "Develop innovative applications to enhance customer experiences and optimize operations",
  },
  {
    id: 5,
    icon: `${SOLUTION}/digital-icon-five.svg`,
    title: "Legacy Application Modernization",
    alt: "Legacy Application Modernization",
    text: "Revamp outdated systems to unlock their full potential.",
  },
  {
    id: 6,
    icon: `${SOLUTION}/digital-icon-six.svg`,
    title: "UI/UX Design and Ideation",
    alt: "UI/UX Design and Ideation",
    text: "Create user-centric interfaces for seamless user interaction.",
  },
  {
    id: 7,
    icon: `${SOLUTION}/digital-icon-seven.svg`,
    title: "Process Consulting",
    alt: "Process Consulting",
    text: "Identify and optimize internal workflows for maximum effectiveness.",
  },
];

const DigitalTransformationCard = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <ServiceAndSolutionsCard
          servicesData={featuresData}
          heading={heading}
        />
      </Container>
      <Container className="xl:hidden lg:hidden md:hidden my-16">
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

export default DigitalTransformationCard;
