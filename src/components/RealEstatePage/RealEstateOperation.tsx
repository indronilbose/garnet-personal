"use client";
import Container from "@/components/Container/Container";
import React from "react";
import { PRODUCTS } from "@/utils/image-imports";
import FeaturesCarousel from "../Hrms/CuttingEdgeFeatures/FeaturesCarousel";

type Props = {};

const healthcareCardData = [
  {
    image: `${PRODUCTS}/real-state-one.webp`,
    title: "Comprehensive Property Management",
    alt: "Comprehensive Property Management",
  },
  {
    image: `${PRODUCTS}/real-state-two.webp`,
    title: "Dynamic Property Listing",
    alt: "Dynamic Property Listing",
  },
  {
    image: `${PRODUCTS}/real-state-three.webp`,
    title: "Efficient RFQ (Request for Quotation)",
    alt: "Efficient RFQ (Request for Quotation)",
  },
  {
    image: `${PRODUCTS}/real-state-four.webp`,
    title: "Compliance and Reporting",
    alt: "Compliance and Reporting",
  },
  {
    image: `${PRODUCTS}/real-state-five.webp`,
    title: "User-Friendly Interface",
    alt: "User-Friendly Interface",
  },
  {
    image: `${PRODUCTS}/real-state-six.webp`,
    title: "Scalability and Integration",
    alt: "Scalability and Integration",
  },
  {
    image: `${PRODUCTS}/real-state-seven.webp`,
    title: "Cloud-Based Accessibility",
    alt: "Cloud-Based Accessibility",
  },
  {
    image: `${PRODUCTS}/real-state-eight.webp`,
    title: "Easy Customization",
    alt: "Easy Customization",
  },
  {
    image: `${PRODUCTS}/real-state-nine.webp`,
    title: "Personalized Workflows",
    alt: "Personalized Workflows",
  },
  {
    image: `${PRODUCTS}/real-state-ten.webp`,
    title: "Personalized Workflows",
    alt: "Personalized Workflows",
  },
];

const RealEstateOperation = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center mt-20">
      <Container>
        <div className="flex flex-col items-center justify-center">
          <h2 className="w-full text-xl md:text-3xl text-white md:w-[60%] text-center font-medium tracking-wide">
            Transform Your Real Estate Operations
          </h2>
          <p className="text-paragraph/60 pt-2 hover:text-white hover:transition-all hover:duration-150 xl:mb-7 mb-3 text-center md:w-[60%]">
            Our Real Estate Management System offers robust features designed to
            streamline and enhance your real estate operations
          </p>
        </div>
      </Container>
      <FeaturesCarousel hrmsCardData={healthcareCardData} />
    </section>
  );
};

export default RealEstateOperation;
