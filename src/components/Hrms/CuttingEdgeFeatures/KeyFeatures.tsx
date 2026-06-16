import React from "react";
import FeaturesComponent from "../../Features/FeaturesComponent";
import { HRMS } from "@/utils/image-imports";

type Props = {};

const featuresData = [
  {
    icon: `${HRMS}/features-icon-one.svg`,
    title: "Analytics and Reporting",
    alt: "Analytics and Reporting",
  },
  {
    icon: `${HRMS}/features-icon-two.svg`,
    title: "Time and Attendance Tracking",
    alt: "Time and Attendance Tracking",
  },
  {
    icon: `${HRMS}/features-icon-three.svg`,
    title: "Employee Self-Service",
    alt: "Employee Self-Service",
  },
  {
    icon: `${HRMS}/features-icon-four.svg`,
    title: "Mobile App Integration",
    alt: "Mobile App Integration",
  },
  {
    icon: `${HRMS}/features-icon-five.svg`,
    title: "Compliance Management",
    alt: "Compliance Management",
  },
  {
    icon: `${HRMS}/features-icon-six.svg`,
    title: "Training and Development",
    alt: "Training and Development",
  },
  {
    icon: `${HRMS}/features-icon-seven.svg`,
    title: "Payroll Management",
    alt: "Payroll Management",
  },
  {
    icon: `${HRMS}/features-icon-eight.svg`,
    title: " Employee Database",
    alt: " Employee Database",
  },
];

const heading = {
    title: "Key Functions of Our HR Management Software",
    description : "Enhance productivity with our intuitive HRMS software tailored to meet diverse organizational needs"
}

const KeyFeatures = (props: Props) => {
  return (
      <FeaturesComponent heading={heading} featuresData={featuresData} />
  );
};

export default KeyFeatures;
