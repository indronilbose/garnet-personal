import FeaturesComponent from "@/components/Features/FeaturesComponent";
import React from "react";
import { SERVICE } from "@/utils/image-imports";

type Props = {};

const featuresData = [
  {
    icon: `${SERVICE}/iso.svg`,
    title: "ISO Certified",
    alt: "ISO Certified"
  },
  {
    icon: `${SERVICE}/data-management.svg`,
    title: "Data Management",
    alt: "Data Management"
  },
  {
    icon: `${SERVICE}/scalability.svg`,
    title: "Scalability",
    alt: "Scalability",
  },
  {
    icon: `${SERVICE}/quick-turn.svg`,
    title: "Quick Turnaround",
    alt: "Quick Turnaround",
  },
  {
    icon: `${SERVICE}/experts.svg`,
    title: "Certified Experts",
    alt: "Certified Experts",
  },
  {
    icon: `${SERVICE}/infrastructure.svg`,
    title: "Best Infrastructure",
    alt: "Best Infrastructure",
  },
  {
    icon: `${SERVICE}/clock.svg`,
    title: "24/7 Support",
    alt: "24/7 Support",
  },
  {
    icon: `${SERVICE}/cost-effect.svg`,
    title: "Cost-effective",
    alt: "Cost-effective",
  },
];

const heading = {
  title: "Why Choose Assimilate Technologies?",
  description:
    "Discover what sets us apart in software maintenance and support",
};

const SoftwareMaintenanceFeatures = (props: Props) => {
  return (
      <FeaturesComponent heading={heading} featuresData={featuresData} />
  );
};

export default SoftwareMaintenanceFeatures;
