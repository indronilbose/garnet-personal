"use client";
import Container from "@/components/Container/Container";
import React, { useState } from "react";
import IntelligenceListSection from "./IntelligenceListSection";
import IntelligenceDetailsSection from "./IntelligenceDetailsSection";
import { DIGITAL_TRANSFORMATION } from "@/utils/image-imports";

type Props = {};

const heading = {
  title: "Powering Transformation with Advanced Technologies",
  content:
    "We leverage cutting-edge technologies to create robust and future-proof digital solutions.",
};

const data = [
  {
    id: 1,
    image: `${DIGITAL_TRANSFORMATION}/digi-trans-one.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digi-trans-one.webp`,
    title: "Artificial Intelligence (AI)",
    alt: "Artificial Intelligence (AI)",
    content: "Make data-driven decisions and automate tasks.",
  },
  {
    id: 2,
    image: `${DIGITAL_TRANSFORMATION}/digi-trans-two.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digi-trans-seven.webp`,
    title: "Blockchain",
    alt: "Blockchain Technology Solutions",
    content: "Ensure secure and transparent transactions.",
  },
  {
    id: 3,
    image: `${DIGITAL_TRANSFORMATION}/digi-trans-three.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digi-trans-eight.webp`,
    title: "Internet of Things (IoT)",
    alt: "Internet of Things (IoT)",
    content: "Connect devices and collect valuable data for insights.",
  },
  {
    id: 4,
    image: `${DIGITAL_TRANSFORMATION}/digi-trans-four.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digi-trans-nine.webp`,
    title: "Metaverse",
    alt: "Metaverse Technology and Solutions",
    content:
      "Explore new avenues for customer engagement and virtual experiences.",
  },
  {
    id: 5,
    image: `${DIGITAL_TRANSFORMATION}/digi-trans-five.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digi-trans-ten.webp`,
    title: "Cloud",
    alt: "Cloud Computing Solutions",
    content: "Access scalable and secure IT infrastructure.",
  },
  {
    id: 6,
    image: `${DIGITAL_TRANSFORMATION}/digi-trans-six.webp`,
    image2: `${DIGITAL_TRANSFORMATION}/digi-trans-eleven.webp`,
    title: "Augmented and Virtual Reality (AR/VR)",
    alt: "AR/VR Technologies and Solutions",
    content: "Deliver immersive training and product experiences.",
  },
];

const IntelligenceSection = (props: Props) => {
  const [selectedItemId, setSelectedItemId] = useState(1);

  const handleItemClick = (id: number) => {
    setSelectedItemId(id);
  };

  return (
    <section className="mt-20">
      <Container>
        <div className="lg:mb-8 mb-2">
          <h2 className="w-full text-xl md:text-3xl text-white md:w-[60%] font-medium tracking-wide">
            {heading.title}
          </h2>
          <p className="text-paragraph/60 py-2 hover:text-white hover:transition-all hover:duration-150 xl:mb-3">
            {heading.content}
          </p>
        </div>
        <div className="xl:flex lg:flex lg:flex-row xl:flex-row flex flex-col gap-3 justify-between lg:gap-9">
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

export default IntelligenceSection;
