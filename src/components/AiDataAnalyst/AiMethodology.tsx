"use client";
import React from "react";
import Container from "../Container/Container";
import MobileViewCarousel from "../Carousel/MobileViewCarousel";
import SectionHeading from "../HeadingComponent/SectionHeading";
import ImageOne from "../../../public/ai/data_engineering.png";
import ImageTwo from "../../../public/ai/analytics_modeling.png";
import ImageThree from "../../../public/ai/data_modeling.png";
import ImageFour from "../../../public/ai/visualization.png";
import AiMethodologyCard from "./AiMethodologyCard";

type Props = {};

const heading = {
  title: "From Raw Data to ROI:",
  content: "Our Methodology",
};

const featuresData = [
  {
    id: 1,
    icon: ImageOne,
    title: "Data Engineering & ETL",
    alt: "Data Engineering & ETL",
    text: "We extract, transform, and load data from your legacy ERP, Excel sheets, and PLCs into a centralized Data Warehouse.",
    link: ''
  },
  {
    id: 2,
    icon: ImageTwo,
    title: "Data Modeling",
    alt: "Data Modeling",
    text: "Structuring data relationships to ensure accurate cross-functional reporting (e.g., linking Sales Orders to Production Batches).",
    link: ''
  },
  {
    id: 3,
    icon: ImageThree,
    title: "Analytics & AI Modeling",
    alt: "Analytics & AI Modeling",
    text: "Applying statistical models and Python/R algorithms to uncover hidden patterns.",
    link: ''
  },
  {
    id: 4,
    icon: ImageFour,
    title: "Visualization & Deployment",
    alt: "Visualization & Deployment",
    text: "Delivering interactive dashboards via PowerBI, Tableau, or custom web portals.",
    link: ''
  },
];

const AiMethodology = (props: Props) => {
  return (
    <section className="mt-10">
      <Container className="xl:block lg:block md:block hidden">
        <AiMethodologyCard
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

export default AiMethodology;
