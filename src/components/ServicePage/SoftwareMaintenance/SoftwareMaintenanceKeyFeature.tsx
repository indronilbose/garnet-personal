import React from "react";
import GridCardComponent from "@/components/GridCardComponent/GridCardComponent";
import { SERVICE } from "@/utils/image-imports";

type Props = {};

const whyChooseCardData = [
  {
    icon: `${SERVICE}/cost-effective-solution.svg`,
    title: "Cost-effective solutions",
    alt: "Cost-effective solutions",
  },
  {
    icon: `${SERVICE}/enhance-productivity.svg`,
    title: "Enhanced productivity",
    alt: "Enhanced productivity",
  },
  {
    icon: `${SERVICE}/main-icon-three.svg`,
    title: "Increased reliability",
    alt: "Increased reliability",
  },
  {
    icon: `${SERVICE}/main-icon-four.svg`,
    title: "24/7 support",
    alt: "24/7 support",
  },
  {
    icon: `${SERVICE}/visuals.svg`,
    title: "Engaging visuals",
    alt: "Engaging visuals",
  },
];

const SoftwareMaintenanceKeyFeature = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center overflow-hidden">
      <GridCardComponent
        cardData={whyChooseCardData}
        heading="Key Features of Our Services"
        description="Discover the unique benefits of our software maintenance and support services"
      />
    </section>
  );
};

export default SoftwareMaintenanceKeyFeature;
