import React from "react";
import FeaturesComponent from "../Features/FeaturesComponent";
import { HRMS } from "@/utils/image-imports";
type Props = {};

const featuresData = [
  {
    icon: `${HRMS}/features-icon-one.svg`,
    title: "Real-Time Inventory Management",
    alt: "Real-Time Inventory Management",
  },
  {
    icon: `${HRMS}/features-icon-two.svg`,
    title: "Purchase & Invoice Coordination",
    alt: "Purchase & Invoice Coordination",
  },
  {
    icon: `${HRMS}/features-icon-three.svg`,
    title: "Data-Centric Decisions with In-Depth Graphs",
    alt: "Data-Centric Decisions with In-Depth Graphs",
  },
  {
    icon: `${HRMS}/features-icon-four.svg`,
    title: "Monitor Staff Performance with App",
    alt: "Monitor Staff Performance with App",
  },
  {
    icon: `${HRMS}/features-icon-five.svg`,
    title: "Effortless Integration with ERP",
    alt: "Effortless Integration with ERP",
  },
];

const heading = {
    title: "Key Functions of our DMS Solution",
    description : "Enhance your distribution processes with advanced functionalities"
}

const KeyFeaturesDms = (props: Props) => {
  return (
      <FeaturesComponent heading={heading} featuresData={featuresData} />
  );
};

export default KeyFeaturesDms;
