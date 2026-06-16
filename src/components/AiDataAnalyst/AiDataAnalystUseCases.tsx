"use client";
import React from "react";
import Container from "../Container/Container";
import MobileViewCarousel from "../Carousel/MobileViewCarousel";
import { SERVICE } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";
import ImageOne from "../../../public/ai/BiServices.png";
import ImageTwo from "../../../public/ai/BiServices-one.png";
import ImageThree from "../../../public/ai/BiServices-two.png";
import ImageFour from "../../../public/ai/BiServices-three.png";
import PartnerAndSolutionCard from "../Partner/PartnerAndSolutionCard";
import AIPartnerAndSolutionCard from "./AIPartnerAndSolutionCard";

type Props = {};

const heading = {
  title: "Enterprise-Grade",
  content: "Business Intelligence (BI)",
};

const featuresData = [
  {
    id: 1,
    icon: ImageOne,
    title: "Operational Dashboards & MIS",
    alt: "Operational Dashboards & MIS",
    text: "Automated daily reporting for production, sales, and finance. Eliminate manual Excel aggregation and get a Single Source of Truth.",
    link:''
  },
  {
    id: 2,
    icon: ImageTwo,
    title: "OEE & Shop Floor Analytics",
    alt: "OEE & Shop Floor Analytics",
    text: "Real-time visualization of machine availability, performance, and quality metrics to identify micro-stoppages.",
    link:''
  },
  {
    id: 3,
   icon: ImageThree,
    title: "Supply Chain Visibility",
    alt: "Supply Chain Visibility",
    text: "End-to-end tracking of raw material movement, WIP (Work in Progress), and finished goods to reduce carrying costs.",
    link:''
  },
  {
    id: 4,
     icon: ImageFour,
    title: "Financial Reconciliation",
    alt: "Financial Reconciliation",
    text: "Automated syncing between production data and financial ledgers (Tally/SAP) to prevent revenue leakage.",
    link:''
  },
];

const AiDataAnalystUseCases = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <AIPartnerAndSolutionCard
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

export default AiDataAnalystUseCases;
