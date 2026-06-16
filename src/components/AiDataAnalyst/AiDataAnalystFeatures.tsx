"use client";
import React from "react";
import ServiceAndSolutionsCard from "../ServiceAndSolutions/ServiceAndSolutionCard";
import Container from "../Container/Container";
import MobileViewCarousel from "../Carousel/MobileViewCarousel";
import { SERVICE } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";
import Image from "../../../public/ai/Challenges.png";
import ImageOne from "../../../public/ai/Challenges1.png";
import ImageTwo from "../../../public/ai/Challenges2.png";
import AiServiceAndSolutionsCard from "./AiServiceAndSolutionsCard";

type Props = {};

const heading = {
  title: "Is Your Data Trapped in Silos?",
  content: "Modern manufacturing generates terabytes of data, yet decision-makers often rely on outdated spreadsheets. We bridge the gap between your machines and your management.",

};

const featuresData = [
  {
    id: 1,
    icon: Image,
    title: "Fragmented Systems",
    alt: "Fragmented Systems",
    text: "ERP, CRM, and PLC data living in disconnected environments.",
  },
  {
    id: 2,
    icon: ImageOne,
    title: "Latency in Reporting",
    alt: "Latency in Reporting",
    text: "Waiting days for end-of-month reports instead of accessing real-time insights.",
  },
  {
    id: 3,
    icon: ImageTwo,
    title: "Reactive Maintenance",
    alt: "Reactive Maintenance",
    text: "Fixing assets only after failure, leading to costly unplanned downtime.",
  },
];

const AiDataAnalystFeatures = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <AiServiceAndSolutionsCard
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

export default AiDataAnalystFeatures;
