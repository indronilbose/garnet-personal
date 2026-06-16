import React from "react";
import GridCardComponent from "../GridCardComponent/GridCardComponent";
import { PRODUCTS } from "@/utils/image-imports";


type Props = {};

const distCardData = [
  {
    icon: `${PRODUCTS}/distribution-icon-one.svg`,
    title: "Proven Performance",
    alt: "Proven Performance",
  },
  {
    icon: `${PRODUCTS}/distribution-icon-two.svg`,
    title: "Agile Development Impact",
    alt: "Agile Development Impact",
  },
  {
    icon: `${PRODUCTS}/distribution-icon-three.svg`,
    title: "Scalability at Its Core",
    alt: "Scalability at Its Core",
  },
  {
    icon: `${PRODUCTS}/distribution-icon-four.svg`,
    title: "Support and Maintenance Success",
    alt: "Support and Maintenance Success",
  },
  {
    icon: `${PRODUCTS}/distribution-icon-five.svg`,
    title: "User Adoption",
    alt: "User Adoption",
  },
];

const DistributionRecordsComponent = (props: Props) => {
  return (
    <section className="flex items-center justify-center">
      <GridCardComponent
        cardData={distCardData}
        heading="Proven Records of an Efficient System"
        description="Experience Exceptional Efficiency and Performance with Our DMS"
      />
    </section>
  );
};

export default DistributionRecordsComponent;
