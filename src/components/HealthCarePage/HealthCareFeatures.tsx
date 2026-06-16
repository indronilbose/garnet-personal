"use client";
import Container from "@/components/Container/Container";
import React from "react";
import { PRODUCTS } from "@/utils/image-imports";
import FeaturesCarousel from "../Hrms/CuttingEdgeFeatures/FeaturesCarousel";

type Props = {};

const healthcareCardData = [
  {
    image: `${PRODUCTS}/image-one.webp`,
    title: "Out-patient Management",
    alt: "Out-patient Management",
  },
  {
    image: `${PRODUCTS}/image-two.webp`,
    title: "In-patient Management",
    alt: "In-patient Management",
  },
  {
    image: `${PRODUCTS}/image-three.webp`,
    title: "Rehabilitation & Physiotherapy",
    alt: "Rehabilitation & Physiotherapy",
  },
  {
    image: `${PRODUCTS}/image-four.webp`,
    title: "Laboratory Management",
    alt: "Laboratory Management",
  },
];

const HealthCareFeatures = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center mt-20">
      <Container>
        <div className="flex flex-col items-center justify-center">
          <h2 className="w-full text-xl md:text-3xl text-white md:w-[60%] text-center font-medium tracking-wide">
            Comprehensive Features To Elevate Your Healthcare
          </h2>
          <p className="text-paragraph/60 pt-2 hover:text-white hover:transition-all hover:duration-150 xl:mb-7 mb-3 text-center md:w-[60%]">
            Our platform provides an all-inclusive suite of features designed to
            streamline every aspect of healthcare management, ensuring
            efficiency and seamless operations
          </p>
        </div>
      </Container>
      <FeaturesCarousel hrmsCardData={healthcareCardData} />
    </section>
  );
};

export default HealthCareFeatures;
