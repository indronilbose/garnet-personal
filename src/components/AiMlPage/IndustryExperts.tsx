import React from "react";
import GridCardComponentTwo from "../GridCardComponent/GridCardComponentTwo";
import { SERVICE } from "@/utils/image-imports";



type Props = {};

const whyChooseCardData = [
  {
    icon: `${SERVICE}/aiml-icon-one.svg`,
    heading: "Manufacturing",
    title: "Streamlined production and predictive maintenance",
    alt: "Streamlined production and predictive maintenance",
  },
  {
    icon: `${SERVICE}/aiml-icon-two.svg`,
    heading: "Oil & Gas",
    title: "Enhanced exploration and production efficiency",
    alt: "Enhanced exploration and production efficiency",
  },
  {
    icon: `${SERVICE}/aiml-icon-three.svg`,
    heading: "Healthcare",
    title: "Improved diagnostics and patient care",
    alt: "Improved diagnostics and patient care",
  },
  {
    icon: `${SERVICE}/aiml-icon-four.svg`,
    heading: "Transportation",
    title: "Optimized logistics and fleet management",
    alt: "Optimized logistics and fleet management",
  },
  {
    icon: `${SERVICE}/aiml-icon-five.svg`,
    heading: "Travel",
    title: "Personalized travel experiences  efficient operations",
    alt: "Personalized travel experiences  efficient operations",
  },
  {
    icon: `${SERVICE}/aiml-icon-six.svg`,
    heading: "Gaming",
    title: "Advanced player analytics and engagement",
    alt: "Advanced player analytics and engagement",
  },
  {
    icon: `${SERVICE}/aiml-icon-seven.svg`,
    heading: "Real Estate",
    title: "Smart property management and valuation",
    alt: "Smart property management and valuation",
  },
  {
    icon: `${SERVICE}/aiml-icon-one.svg`,
    heading: "Government",
    title: "Data-driven public services and resource management",
    alt: "Data-driven public services and resource management",
  },
];

const AimlFeatures = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center ">
      <GridCardComponentTwo
        cardData={whyChooseCardData}
        heading="AI & ML Solutions Across Industries"
        description={""}
      />
    </section>
  );
};

export default AimlFeatures;
