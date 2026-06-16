"use client";
import React from "react";
import CarouselWithProgressBar from "../Carousel/CarouselWithProgressBar";
import { OUR_APPROACH } from "@/utils/image-imports";

type Props = {};

const cardsData = [
  {
    title: "Simplified Technology Solutions",
    description:
      "Streamlined solutions for complex challenges, offering innovative tech-driven strategies for businesses of all sizes.",
    icon: `${OUR_APPROACH}/our-approach-one.svg`,
    alt: "Our Approach: Simplify. Strategize. Deliver",
  },
  {
    title: "Client-Centric Methodology",
    description:
      "Tailored solutions with a focus on understanding client needs, ensuring efficient planning, execution, and ongoing support for optimal outcomes.",
    icon: `${OUR_APPROACH}/our-approach-two.svg`,
    alt: "Icon representing the approach to simplify, strategize, and deliver",
  },
  {
    title: "Agile Project Management",
    description:
      "Structured approach with agile methodologies, ensuring adaptability, transparency, and continuous improvement throughout the project lifecycle.",
    icon: `${OUR_APPROACH}/our-approach-three.svg`,
    alt: "Visual representation of the approach: Simplify, Strategize, Deliver",
  },
  {
    title: "Expertise-Driven Development  ",
    description:
      "Dedicated teams of seasoned professionals ensuring in-depth domain knowledge, meticulous planning, and superior execution for unparalleled results.",
    icon: `${OUR_APPROACH}/our-approach-four.svg`,
    alt: "Icon depicting the approach of Simplify, Strategize, Deliver",
  },
  {
    title: "Quality Assurance & Feedback Loop",
    description:
      "Rigorous testing at every stage, coupled with proactive feedback integration, ensuring high-quality deliverables that meet and exceed client expectations.",
    icon: `${OUR_APPROACH}/our-approach-five.svg`,
    alt: "Icon for Assimilate Technologies' method of Simplify, Strategize, Deliver",
  },
];

const leftSectionData = {
  title: "Our Approach",
  desc: "Simplify. Strategize. Deliver",
  detail:
    "Streamlined processes, strategic planning, and efficient execution for delivering tailored technology solutions to propel your business forward.",
  btnText: "Contact Us",
  btnLink: "/company/contact-us",
};

const   OurApproach = (props: Props) => {
  return (
    <CarouselWithProgressBar
      cardsData={cardsData}
      leftSectionData={leftSectionData}
      className="xl:mt-0"
    />
  );
};

export default OurApproach;
