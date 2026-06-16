"use client";
import React from "react";
import { PRODUCTS } from "@/utils/image-imports";
import FeaturesCarousel from "../Hrms/CuttingEdgeFeatures/FeaturesCarousel";
import Container from "../Container/Container";

type Props = {};

const hrmsCardData = [
  {
    image: `${PRODUCTS}/distribution-one.webp`,
    title: "Real-Time Inventory Management",
    alt: "Track inventory across multiple locations seamlessly.",
  },
  {
    image: `${PRODUCTS}/distribution-two.webp`,
    title: "Order Processing",
    alt: "Automate workflows from order entry to shipment",
  },
  {
    image: `${PRODUCTS}/distribution-three.webp`,
    title: "Warehouse Management",
    alt: "Optimize warehouse operations from receiving to shipping",
  },
  {
    image: `${PRODUCTS}/distribution-four.webp`,
    title: "Integration and Scalability",
    alt: "Integrate with existing systems and scale effortlessly",
  },
  {
    image: `${PRODUCTS}/distribution-five.webp`,
    title: "Transportation Management",
    alt: "Monitor shipments in real-time for proactive issue resolution",
  },
  {
    image: `${PRODUCTS}/distribution-six.webp`,
    title: "Reporting and Analytics",
    alt: "Gain insights with robust reports and dashboards",
  },
];

const DistributionFeatures = (props: Props) => {
  return (
    <section className="mt-20 flex flex-col items-center justify-center">
      <Container>
        <div className="flex flex-col items-center justify-center">
          <h2 className="w-full text-xl md:text-3xl text-white md:w-[60%] text-center font-medium tracking-wide">
            Powerful Features For Efficient Distribution Management
          </h2>
          <p className="text-paragraph/60 pt-2 hover:text-white hover:transition-all hover:duration-150 xl:mb-7 mb-3 text-center md:w-[60%]">
            Our distribution solutions provide end-to-end visibility and control
            across the distribution lifecycle.
          </p>
        </div>
      </Container>
      <FeaturesCarousel hrmsCardData={hrmsCardData} />
    </section>
  );
};

export default DistributionFeatures;
