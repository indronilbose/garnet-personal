"use client";
import Container from "@/components/Container/Container";
import React from "react";
import FeaturesCarousel from "../Hrms/CuttingEdgeFeatures/FeaturesCarousel";
import { ERP } from "@/utils/image-imports";
type Props = {};

const hrmsCardData = [
  {
    image: `${ERP}/erp-retain-gaint-one.webp`,
    title: "Retail Giant Optimization",
    alt: "Retail Optimization Solutions",
  },
  {
    image: `${ERP}/manufacturing-efficiency-two.webp`,
    title: "Manufacturing Efficiency Boost",
    alt: "Boosting Manufacturing Efficiency",
  },
  {
    image: `${ERP}/global-expension-three.webp`,
    title: "Global Expansion Simplified",
    alt: "Global Expansion Simplified",
  },
  {
    image: `${ERP}/service-sector-four.webp`,
    title: "Service Sector Agility",
    alt: "Global Expansion Simplified",
  },
];

const ErpSuccessStories = (props: Props) => {
  return (
    <section className="mt-20 flex flex-col items-center justify-center">
      <Container>
        <div className="flex flex-col items-center justify-center">
          <h2 className="w-full text-xl md:text-3xl text-white md:w-[60%] text-center font-medium tracking-wide ">
            Success Stories with ERP Next
          </h2>
          <p className="text-paragraph/60 pt-2 hover:text-white hover:transition-all hover:duration-150 xl:mb-7 mb-3 text-center md:w-[60%]">
            See how businesses have achieved operational excellence with ERP
            Next
          </p>
        </div>
      </Container>
      <FeaturesCarousel hrmsCardData={hrmsCardData} />
    </section>
  );
};

export default ErpSuccessStories;
