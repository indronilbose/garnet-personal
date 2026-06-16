"use client";
import React from "react";
import TechSolutionSection from "../TechSolutionSection/TechSolutionSection";
import { OPERATION } from "@/utils/image-imports"
import ImageOne from "../../../public/service-opration/service-operation-one.webp";
import ImageTwo from "../../../public/service-opration/service-operation-two.webp";
import ImageThree from "../../../public/service-opration/service-operation-three.webp";
import ImageFour from "../../../public/service-opration/service-operation-four.webp";
import ImageFive from "../../../public/service-opration/service-operation-five.webp";

type Props = {};

const operations = [
  {
    name: "ERP Systems",
    title:
      "Streamline your operations with ERP Next for efficient business management",
    image:  ImageOne,
    link: "/products/erp-solutions",
    alt: "Banner for ERP systems solutions",
  },
  {
    name: "HRMS Solutions",
    title:
      "Empower your HR department with our comprehensive HR management systems.",
    image:ImageThree,
    link: "/products/hrms-solutions",
    alt: "Banner for HRMS solutions",
  },
  {
    name: "Healthcare Management ",
    title:
      "Optimize patient care and management with our seamless healthcare solutions.",
    image:ImageFour,
    link: "/products/healthcare-management",
    alt: "Banner for healthcare management solutions",
  },
  {
    name: "Real Estate Management ",
    title:
      "Efficiently manage your real estate properties with our intuitive solutions.",
    image: ImageFive,
    link: "/products/real-estate-management",
    alt: "Banner for real estate management solutions",
  },
  {
    name: "Distribution Management System ",
    title:
      "Our state-of-the-art Distributor Management System streamlines coordination from production to delivery, enhancing supply chain efficiency.",
    image:ImageTwo,
    link: "/products/distribution-management",
    alt: "Banner for distribution management system solutions",
  },
];

const OperationSection = (props: Props) => {
  return (
    <TechSolutionSection
      operations={operations}
      heading="Ready Platforms to Kick-Start Business Operations"
      desc="We deliver best Technology Solutions, Tailored for You"
    />
  );
};

export default OperationSection;
