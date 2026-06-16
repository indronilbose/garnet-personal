import React from "react";
import GridCardComponent from "../GridCardComponent/GridCardComponent";
import { SERVICE } from "@/utils/image-imports";

type Props = {};

const whyChooseCardData = [
  {
    icon: `${SERVICE}/why-choose-icon-one.svg`,
    title: "Industry-leading expertise",
    alt:"Industry-Leading IT Expertise"
  },
  {
    icon: `${SERVICE}/why-choose-icon-two.svg`,
    title: "Tailored solutions for your business needs",
     alt:"Custom IT Solutions for Your Business Needs"
  },
  {
    icon: `${SERVICE}/why-choose-icon-three.svg`,
    title: "Proven track record of success",
    alt:"Proven Track Record of IT Success"

  },
  {
    icon: `${SERVICE}/why-choose-icon-four.svg`,
    title: "Cutting-edge technology adoption",
    alt:"Cutting-edge technology adoption"
  },
  {
    icon: `${SERVICE}/why-choose-icon-five.svg`,
    title: "Cutting-edge technology adoption",
    alt:"Cutting-edge technology adoption"
  },
];

const WhyChooseUs = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center">
      <GridCardComponent
        cardData={whyChooseCardData}
        heading="Why Choose Assimilate Technologies?"
        description="Why Partner with Us"
      />
    </section>
  );
};

export default WhyChooseUs;
