"use client";
import Container from "@/components/Container/Container";
import React from "react";
import FeaturesCarousel from "./FeaturesCarousel";
import { HRMS } from "@/utils/image-imports";

type Props = {};

const hrmsCardData = [
  {
    image: `${HRMS}/emp-management.webp`,
    title: "Employee Management",
    alt: "Employee Management",
  },
  {
    image: `${HRMS}/emp-lifecycle.webp`,
    title: "Employee Lifecycle",
    alt: "Employee Lifecycle",
  },
  {
    image: `${HRMS}/leave-and-attendance.webp`,
    title: "Leave and Attendance",
    alt: "Leave and Attendance",
  },
  {
    image: `${HRMS}/shift-management.webp`,
    title: "Shift Management",
    alt: "Shift Management",
  },
  {
    image: `${HRMS}/expenses-claim.webp`,
    title: "Expense Claims and Advances",
    alt: "Expense Claims and Advances",
  },
  {
    image: `${HRMS}/hiring.webp`,
    title: "Hiring",
    alt: "Hiring",
  },
  {
    image: `${HRMS}/performance-management.webp`,
    title: "Performance Management",
    alt: "Performance Management",
  },
];

const CuttingEdgeFeatures = (props: Props) => {
  return (
    <section className="mt-20 flex flex-col items-center justify-center">
      <Container>
        <div className="flex flex-col items-center justify-center">
          <h2 className="w-full text-xl md:text-3xl text-white md:w-[60%] text-center font-medium tracking-wide">
            Comprehensive HRMS Solution with Cutting-edge Features
          </h2>
          <p className="text-paragraph/60 pt-2 hover:text-white hover:transition-all hover:duration-150 xl:mb-7 mb-3 text-center md:w-[60%]">
            Experience a robust HR Management System tailored for modern
            organizations, offering over 13 essential modules
          </p>
        </div>
      </Container>
      <FeaturesCarousel hrmsCardData={hrmsCardData} />
    </section>
  );
};

export default CuttingEdgeFeatures;
