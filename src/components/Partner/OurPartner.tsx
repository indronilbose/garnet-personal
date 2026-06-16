"use client";
import React from "react";
import CarouselWithProgressBar from "../Carousel/CarouselWithProgressBar";
import { OUR_APPROACH } from "@/utils/image-imports";
import Image from "../../../public/Partner-icon/icon1.svg";
import ImageOne from "../../../public/Partner-icon/icon1.svg";
import ImageTwo from "../../../public/Partner-icon/icon1.svg";
type Props = {};

const cardsData = [
  {
    number: "1",
    title: "Submit Your Application",
    description:
      "Fill out our partner application form with your company details and areas of expertise.",
   icon: `${OUR_APPROACH}/our-approach-one.svg`,
    alt: "Step 1",
  },
  {
    number: "2",
    title: "Attend a Partner Onboarding Session",
    description:
      "Join our comprehensive onboarding to understand our solutions and partnership benefits.",
    icon: `${OUR_APPROACH}/our-approach-two.svg`,
    alt: "Step 2",
  },
  {
    number: "3",
    title: "Start Pitching With Our Support",
    description:
      "Begin engaging with clients using our sales enablement tools and dedicated support.",
    icon: `${OUR_APPROACH}/our-approach-three.svg`,
    alt: "Step 3",
  },
];

const leftSectionData = {
  title: "How To Get Started",
 desc: "Simplify. Strategize. Deliver",
   detail:
    "Streamlined processes, strategic planning, and efficient execution for delivering tailored technology solutions to propel your business forward.",
  btnText: "Contact Us",
  btnLink: "/company/contact-us",
};

const OurPartner = (props: Props) => {
  return (
    <CarouselWithProgressBar
      cardsData={cardsData}
      leftSectionData={leftSectionData}
      className="xl:mt-10"
    />
  );
};

export default OurPartner;
