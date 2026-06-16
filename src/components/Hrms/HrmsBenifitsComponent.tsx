import React from "react";
import GridCardComponent from "../GridCardComponent/GridCardComponent";
import { HRMS } from "@/utils/image-imports";


type Props = {};

const whyChooseCardData = [
  {
    icon: `${HRMS}/why-choose-one.svg`,
    title: "Increased Operational Efficiency",
    alt: "Increased Operational Efficiency",
  },
  {
    icon: `${HRMS}/why-choose-two.svg`,
    title: "Enhanced Employee Engagement",
    alt: "Enhanced Employee Engagement",
  },
  {
    icon: `${HRMS}/why-choose-three.svg`,
    title: "Cost Savings",
    alt: "Cost Savings",
  },
  {
    icon: `${HRMS}/why-choose-four.svg`,
    title: "Scalability",
    alt: "Scalability",
  },
  {
    icon: `${HRMS}/why-choose-five.svg`,
    title: "Improved Compliance",
    alt: "Improved Compliance",
  },
];

const HrmsBenifitsComponent = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center">
      <GridCardComponent
        cardData={whyChooseCardData}
        heading="Unlock Benefits with Assimilate HRMS"
        description="Maximize efficiency and elevate employee experience with our powerful HRMS solution"
      />
    </section>
  );
};

export default HrmsBenifitsComponent;
