import React from "react";
import CarouselWithProgressBar from "@/components/Carousel/CarouselWithProgressBar";
import { OUR_APPROACH } from "@/utils/image-imports";

type Props = {};

const cardsData = [
  {
    title: "Assessment",
    description:
      "We conduct a thorough analysis of your software, identifying issues, and improvement areas, and defining clear objectives to ensure tailored and effective support solutions",
    icon: `${OUR_APPROACH}/maintenance-one.svg`,
    alt: "Assessment",
  },
  {
    title: "Implementation",
    description:
      "Our experts execute the maintenance plan, integrating upgrades, fixes, and optimizations, ensuring minimal disruption and seamless functionality enhancements.",
    icon: `${OUR_APPROACH}/maintenance-two.svg`,
    alt: "Implementation",
  },
  {
    title: "Evaluation",
    description:
      "Post-implementation, we rigorously evaluate performance, user feedback, and system stability, ensuring continuous improvement and satisfaction with our support services.",
    icon: `${OUR_APPROACH}/maintenance-one.svg`,
    alt: "Evaluation",
  },
];

const leftSectionData = {
  title: "Our Proven Approach To Software Support",
  desc: "",
  detail:
    "Learn how our systematic approach ensures effective and efficient software maintenance and support",
  btnText: "Contact Us",
  btnLink: "/contact-us",
};

const SoftwareMaintenanceCarousel = (props: Props) => {
  return (
      <CarouselWithProgressBar
        cardsData={cardsData}
        leftSectionData={leftSectionData}
        className="mt-20"
      />
  );
};

export default SoftwareMaintenanceCarousel;
