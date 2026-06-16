"use client";
import React, { useState } from "react";

import {
  cloudServiceImages,
  frameworks,
  AiMlTools,
  progLang,
  UiUxDesign
} from "../../ServicePage/TechStackSection/teckStackImagesData";
import MainCarousel from "@/components/CarouselTab/MainCarousel";
import Container from "@/components/Container/Container";
import SectionHeading from "@/components/CarouselTab/SectionHeading";
import CarouselTabs from "@/components/CarouselTab/CarouselTabs";

type Props = {
  // id: any,
  // onClick : any
};

const headingData = [
  {
    title: "Our Tech Expertise",
    description: "Employing the best technologies to develop robust AI and ML solutions",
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

const DigiTransformationTechnicalStack = (props: Props) => {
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
    <section className= "relative mt-20 overflow-x-hidden" >
      <Container>
        <SectionHeading headingData={headingData} />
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

export default DigiTransformationTechnicalStack;
