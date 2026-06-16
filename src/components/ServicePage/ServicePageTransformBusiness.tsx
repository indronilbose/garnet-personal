"use client";
import React from "react";
import TechSolutionSection from "../TechSolutionSection/TechSolutionSection";
import { SERVICE } from "@/utils/image-imports";
import { OPERATION } from "@/utils/image-imports";

type Props = {};

const operations = [
  {
    id: 1,
    name: "Custom Software Development and Support",
    title:
      "Building custom software to create solutions that cater to each unique requirement. ",
    image: `${SERVICE}/service-solution-one.webp`,
    link: "/services/software-developement",
    alt:"Image for ERP Systems Operation"
  },
  {
    id: 2,
    name: "AI-ML Solutions",
    title:
      "Empowering your business with tailored AI & ML Solutions to convert data into insights.",
    image: `${SERVICE}/service-solution-two.webp`,
    link: "/services/ai-ml",
    alt:"Image for Distribution Management System Operation"
  },
  {
    id: 3,
    name: "UI & UX Design ",
    title:
      "Crafting intuitive and engaging user interfaces for optimal user experiences",
    image:`${SERVICE}/service-solution-three.webp`,
    link: "/services/ui-ux",
    alt:"Image for HRMS Solutions Operation"
  },
  {
    id: 4,
    name: "No-Code/Low-Code Solutions ",
    title:
      "Accelerate your development process with our no-code and low-code platforms",
    image: `${SERVICE}/service-solution-four.webp`,
    link: "/services/lowcode-nocode",
    alt:"Image for Healthcare Management Operation"
  },
  {
    id: 5,
    name: "Digital Transformation",
    title:
      "Boost your online presence with a comprehensive plan from website creation to online visibility.",
    image: `${OPERATION}/service-operation-five.webp`,
    link: "/services/digital-transformation",
    alt:"Image for Distribution Management System Operation"
  },
];

const ServicePageTransformBusiness = (props: Props) => {
  return (
    <TechSolutionSection
      operations={operations}
      heading="Transform Your Business with Our Comprehensive Services"
      desc="We deliver best Technology Solutions, Tailored for You"
    />
  );
};

export default ServicePageTransformBusiness;
