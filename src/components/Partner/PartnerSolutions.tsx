"use client";
import React from "react";
import Container from "../Container/Container";
import MobileViewCarousel from "../Carousel/MobileViewCarousel";
import { SERVICE } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";
import PartnerAndSolutionCard from "./PartnerAndSolutionCard";
import ImageOne from "../../../public/Partner-icon/solutions_one.svg";
import ImageTwo from "../../../public/Partner-icon/solutions_two.svg";
import ImageThree from "../../../public/Partner-icon/solutions_three.svg";
import ImageFour from "../../../public/Partner-icon/solutions_four.svg";
import ImageFive from "../.././../public/Partner-icon/solutions_five.svg";

type Props = {};

const heading = {
  title: "Our Solutions",
  content: "Empower your clients with our comprehensive suite of enterprise solutions",
};

const featuresData = [
  {
    id: 1,
    icon: ImageOne,
    title: "ERP Solutions",
    alt: "ERP Solutions",
    text: "Streamline your operations with ERP Next for efficient business management",
    link:''
  },
  {
    id: 2,
    icon: ImageTwo,
    title: "AI Tools & Automation",
    alt: "AI Tools & Automation",
    text: "Leverage intelligent automation to transform business processes and enhance productivity",
    link:''
  },
  {
    id: 3,
   icon: ImageThree,
    title: "CXO Nexus",
    alt: "CXO Nexus",
    text: "Connect C-level executives with strategic insights and decision-making tools",
    link:''
  },
  {
    id: 4,
     icon: ImageFour,
    title: "AI CallOps",
    alt: "AI CallOps",
    text: "Revolutionize customer communications with AI-powered call operations",
    link:''
  },
  {
    id: 5,
     icon: ImageFive,
    title: "Data Analytics",
    alt: "Data Analytics",
    text: "Transform raw data into actionable insights with advanced analytics solutions",
    link:''
  },
];

const PartnerSolutions = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <PartnerAndSolutionCard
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

export default PartnerSolutions;
