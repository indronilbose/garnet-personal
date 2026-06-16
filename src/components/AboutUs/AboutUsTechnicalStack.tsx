"use client";
import React, { useState } from "react";
import Container from "../Container/Container";
import CarouselTabs from "../CarouselTab/CarouselTabs";

import {
  cloudServiceImages,
  frameworks,
  AiMlTools,
  progLang,
  UiUxDesign,
} from "../ServicePage/TechStackSection/teckStackImagesData";

import MainCarousel from "@/components/CarouselTab/MainCarousel";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {
  id: any;
  onClick: any;
};

const headingData = [
  {
    title: "Our Partner Ecosystem",
    description:
      "Our collaborative network of industry leaders and innovators drives value and fosters outcome-oriented advanced solutions for our clients",
  },
];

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

const AboutUsTechnicalStack = ({ id, onClick }: Props) => {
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
    <section
      className="xl:mt-[450px] md:mt-[500px] lg:mt-[500px] mt-[750px] xl:pt-0 md:pt-0 lg:pt-0 overflow-x-hidden"
      id={id}
      onClick={onClick}
    >
      <Container>
        <SectionHeading
          heading="Our Partner Ecosystem"
          desc="Our collaborative network of industry leaders and innovators drives value and fosters outcome-oriented advanced solutions for our clients"
          centerText={true}
        />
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

export default AboutUsTechnicalStack;
