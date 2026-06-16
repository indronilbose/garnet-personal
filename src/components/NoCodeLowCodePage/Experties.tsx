"use client";
import React, { useState } from "react";
import MainCarousel from "../CarouselTab/MainCarousel";
import {
  cloudServiceImages,
  frameworks,
  AiMlTools,
  progLang,
  UiUxDesign,
} from "../ServicePage/TechStackSection/teckStackImagesData";
import Container from "../Container/Container";
import CarouselTabs from "../CarouselTab/CarouselTabs";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {};

const heading = {
  title: "Unmatched Expertise. Limitless Potential",
  description:
    "Innovate with robust APIs and scalable architectures. Our team of low-code/no-code specialists brings deep knowledge and proven experience to deliver the perfect solution.",
};
const tabHeadings = [
  {
    id: 1,
    title: "Cloud Services",
  },
  {
    id: 2,
    title: "Frameworks",
  },
  {
    id: 3,
    title: "AI/ML Tools",
  },
  {
    id: 4,
    title: "UI/UX Design",
  },
  {
    id: 5,
    title: "Programming Language",
  },
];

const Experties = (props: Props) => {
  const [selectedTab, setSelectedTab] = useState(tabHeadings[0].title);

  const renderCarousel = () => {
    switch (selectedTab) {
      case "Cloud Services":
        return <MainCarousel imageData={cloudServiceImages} />;
      case "Frameworks":
        return <MainCarousel imageData={frameworks} />;
      case "AI/ML Tools":
        return <MainCarousel imageData={AiMlTools} />;
      case "UI/UX Design":
        return <MainCarousel imageData={UiUxDesign} />;
      case "Programming Language":
        return <MainCarousel imageData={progLang} />;
      default:
        return null;
    }
  };

  return (
    <section className="mt-20">
      <Container>
        <SectionHeading heading={heading.title} desc={heading.description} centerText={true} />
        <CarouselTabs
          tabHeadings={tabHeadings}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
        />
        <div className="flex items-center justify-center">
          <div className="w-[80%]">
            <div>{renderCarousel()} </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Experties;
