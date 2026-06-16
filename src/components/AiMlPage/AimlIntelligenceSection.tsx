"use client";
import Container from "@/components/Container/Container";
import React, { useState } from "react";
import IntelligenceDetailsSection from "../ServicePage/DigitalTransformation/IntelligenceDetailsSection";
import IntelligenceListSection from "../ServicePage/DigitalTransformation/IntelligenceListSection";
import { DIGITAL_TRANSFORMATION } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {};

const heading = {
  title:
    "Business Use Cases Powered by AI & ML Intelligence",
  content: "We offer feature-rich solutions to deliver exceptional results",
};

const data = [
  {
    id: 1,
    image: `${DIGITAL_TRANSFORMATION}/digital_image_one.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digital_image_one.webp`,
    title: "Sales Prediction",
    alt: "Sales Prediction",
    content:
      "Forecast sales trends with remarkable accuracy, optimize pricing strategies, and maximize revenue potential.",
  },
  {
    id: 2,
    image: `${DIGITAL_TRANSFORMATION}/digital-one.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digital-five.webp`,
    title: "Marketing Optimization",
    alt: "Marketing Optimization",
    content:
      "Leverage AI to personalize campaigns, target the right audience, and boost marketing ROI",
  },
  {
    id: 3,
    image: `${DIGITAL_TRANSFORMATION}/digital-two.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digital-six.webp`,
    title: "Customer Relationship Management",
    alt: "Customer Relationship Management",
    content:
      "Implement intelligent chatbots, personalize customer experiences, and strengthen customer loyalty",
  },
  {
    id: 4,
    image: `${DIGITAL_TRANSFORMATION}/digital-three.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digital-seven.webp`,
    title: "Data Analytics & Automation",
    alt: "Data Analytics & Automation",
    content:
      "Gain actionable insights from vast data sets, automate repetitive tasks, and enhance decision-making",
  },
  {
    id: 5,
    image: `${DIGITAL_TRANSFORMATION}/digital-four.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digital-eight.webp`,
    title: "Operational Efficiency",
    alt: "Operational Efficiency",
    content:
      "Optimize workflows, identify bottlenecks, and streamline processes for seamless operations",
  },
  {
    id: 6,
    image: `${DIGITAL_TRANSFORMATION}/digital-nine.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digital-nine.webp`,
    title: "Service Optimization",
    alt: "Service Optimization",
    content:
      "Automate ticketing systems, personalize support interactions, and improve customer service experiences.",
  },
  {
    id: 7,
    image: `${DIGITAL_TRANSFORMATION}/digital-ten.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digital-ten.webp`,
    title: "Task Automation",
    alt: "Task Automation",
    content:
      "Reduce manual effort and human error through AI-powered task automation.",
  },
];

const AimlIntelligence = (props: Props) => {
  const [selectedItemId, setSelectedItemId] = useState(1);

  const handleItemClick = (id: number) => {
    setSelectedItemId(id);
  };

  return (
    <section className="mt-20">
      <Container>
        <SectionHeading
          heading={heading.title}
          desc={heading.content}
          centerText={false}
        />
        <div className="flex flex-col gap-3 lg:flex lg:flex-row lg:justify-between lg:gap-9">
          <IntelligenceDetailsSection
            selectedItem={selectedItemId}
            data={data}
          />

          <IntelligenceListSection data={data} onItemClick={handleItemClick} />
        </div>
      </Container>
    </section>
  );
};

export default AimlIntelligence;
