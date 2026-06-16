import FeaturesComponent from "@/components/Features/FeaturesComponent";
import React from "react";
import { SERVICE } from "@/utils/image-imports";

type Props = {};

const featuresData = [
  {
    icon: `${SERVICE}/icon-one.svg`,
    title: "Client-Centricity",
    alt: "Client-Centricity",
  },
  {
    icon: `${SERVICE}/icon-two.svg`,
    title: "Resilience and Security",
    alt: "Resilience and Security",
  },
  {
    icon: `${SERVICE}/icon-three.svg`,
    title: "Scalability and Agility",
    alt: "Scalability and Agility",
  },
  {
    icon: `${SERVICE}/icon-four.svg`,
    title: "State-of-the-Art Technology Expertise",
    alt: "State-of-the-Art Technology Expertise",
  },
  {
    icon: `${SERVICE}/icon-five.svg`,
    title: "Comprehensive Services",
    alt: "Comprehensive Services",
  },
];

const heading = {
  title: "Why are we the Preferred Tech Partner to Business Worldwide",
  description:
    "Our proven approach covers every stage of the entire development from concept to deployment to maintenance",
};

const WorldWideBusinessSection = (props: Props) => {
  return (
      <FeaturesComponent heading={heading} featuresData={featuresData} />
  );
};

export default WorldWideBusinessSection;
