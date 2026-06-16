import React from "react";
import { OUR_APPROACH } from "@/utils/image-imports";


import CarouselWithProgressBar from "@/components/Carousel/CarouselWithProgressBar";

type Props = {};

const cardsData = [
  {
    title: "Quality Industry Experience",
    description: "Leverage our extensive experience across various industries.",
    icon: `${OUR_APPROACH}/maintenance-one.svg`,
    alt: "Quality Industry Experience",
  },
  {
    title: "Global Clientele",
    description: "Benefit from our familiarity with diverse work cultures",
    icon: `${OUR_APPROACH}/maintenance-two.svg`,
    alt: "Global Clientele",
  },
  {
    title: "Dedicated Point-of-Contact (POC)",
    description: "⦁	Ensure seamless communication and quick query resolution.",
    icon: `${OUR_APPROACH}/digi-marketing-one.svg`,
    alt: "Dedicated Point-of-Contact (POC)",
  },
  {
    title: "Detailed & Strict NDA",
    description: "Trust us to protect your sensitive information.",
    icon: `${OUR_APPROACH}/digi-marketing-two.svg`,
    alt: "Detailed & Strict NDA",
  },
  {
    title: "Data-Driven Services",
    description: "Make informed decisions with our data-driven approach.",
    icon: `${OUR_APPROACH}/digi-marketing-three.svg`,
    alt: "Data-Driven Services",
  },
  {
    title: "Omnichannel Personalization",
    description: "Deliver personalized experiences across all channels.",
    icon: `${OUR_APPROACH}/digi-marketing-four.svg`,
  },
  {
    title: "Campaign Monitoring and Evaluation",
    description: "Optimize campaigns with thorough monitoring and evaluation.",
    icon: `${OUR_APPROACH}/digi-marketing-five.svg`,
    alt: "Omnichannel Personalization",
  },
  {
    title: "Competitive Pricing & Packages",
    description: "Access top-tier services at affordable rates.",
    icon: `${OUR_APPROACH}/digi-marketing-six.svg`,
    alt: "Competitive Pricing & Packages",
  },
];

const leftSectionData = {
  title: "Why Choose Assimilate - Expertise That Makes Us Stand Out",
  desc: "",
  detail: "Discover what makes our digital marketing services exceptional",
  btnText: "Contact Us",
  btnLink: "/company/contact-us",
};

const DigitalMarketingExperties = (props: Props) => {
  return (
    <CarouselWithProgressBar
      cardsData={cardsData}
      leftSectionData={leftSectionData}
      className="mt-20"
    />
  );
};

export default DigitalMarketingExperties;
