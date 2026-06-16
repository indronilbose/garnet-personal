import React from "react";
import CarouselWithProgressBar from "../Carousel/CarouselWithProgressBar";
import { OUR_APPROACH } from "@/utils/image-imports";


type Props = {};

const cardsData = [
  {
    title: "Market Research and Analysis",
    description:
      "We conduct comprehensive market research and analysis to understand your target audience, their needs, and industry trends, ensuring a user-centric design approach for your app's UI/UX.",
    icon: `${OUR_APPROACH}/marketresearch.svg`,
    alt:"Carousal card image not found"
  },
  {
    title: "Concept Presentation",
    description:
      "Our team develops and presents creative concepts, showcasing innovative design solutions and user experiences tailored to your brand and objectives, helping you visualize the final product.",
    icon: `${OUR_APPROACH}/concept.svg`,
    alt:"Carousal card image not found"
  },
  {
    title: "UI/UX Wireframes",
    description:
      "We create detailed wireframes to map out the structure and flow of your app, providing a clear visual guide to the layout and user interactions.",
    icon: `${OUR_APPROACH}/wiframes.svg`,
    alt:"Carousal card image not found"
  },
  {
    title: "Fully Functional UX/UI",
    description:
      "Our designers and developers collaborate to build fully functional UX/UI designs, integrating aesthetic appeal with seamless usability for an exceptional user experience.",
    icon: `${OUR_APPROACH}/uxdesign.svg`,
    alt:"Carousal card image not found"
  },
  {
    title: "Prototype Testing",
    description:
      "We conduct thorough prototype testing to identify and address potential issues, ensuring the design is intuitive, functional, and aligned with user expectations.",
    icon: `${OUR_APPROACH}/prototyping.svg`,
    alt:"Carousal card image not found"
  },
  {
    title: "Front-end Development",
    description:
      "Our front-end development team brings the UI/UX design to life with clean, efficient code, ensuring a responsive, interactive, and visually appealing application",
    icon: `${OUR_APPROACH}/frontend.svg`,
    alt:"Carousal card image not found"
  },
  {
    title: "UI Testing Process",
    description:
      "We perform rigorous UI testing to validate the design's functionality, usability, and performance, ensuring a flawless user experience across different devices and platforms.",
    icon: `${OUR_APPROACH}/testing.svg`,
    alt:"Carousal card image not found"
  },
];

const leftSectionData = {
  title: "Strategic Approach to Exceptional UI/UX Design",
  desc: "",
  detail:
    "Our meticulous process ensures every aspect of your app's UI/UX is optimized for performance and user satisfaction",
  btnText: "",
  btnLink: "/company/contact-us",
};

const StrategicApproach = (props: Props) => {
  return (
    <CarouselWithProgressBar
      cardsData={cardsData}
      leftSectionData={leftSectionData}
      className="xl:mt-[103px]"
    />
  );
};

export default StrategicApproach;
