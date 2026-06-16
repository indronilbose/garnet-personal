"use client";
import React, { useEffect } from "react";
import ServiceAndSolutionsSectionForDesktop from "./ServiceAndSolutionsSectionForDesktop";
import MobileViewCarousel from "../Carousel/MobileViewCarousel";
import Container from "../Container/Container";
import { SERVICE_SOLUTION } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {};

const heading = {
  title: "Our Services and Solutions",
  content: "Our On-Demand Services",
};

const servicesData = [
  {
    id: 1,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-one.svg`,
    title: "Custom Software Development and Support",
    text: "Building custom software to create solutions that cater to each unique requirement.",
    alt: "Custom Software Development and Support",
  },
  {
    id: 2,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-two.svg`,
    title: "AI ML Development Solution",
    text: "Empowering your business with customized AI ML Development Services to convert data into actionable insights enhancing decision-making.",
    alt: "AI-ML Solutions",
  },
  {
    id: 3,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-three.svg`,
    title: "UI & UX Design",
    text: "Crafting intuitive and engaging user interfaces for optimal user experiences.",
    alt: "UI & UX Design",
  },
  {
    id: 4,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-four.svg`,
    title: "No-Code/Low-Code Solutions",
    text: "Accelerate your development process with our no-code and low-code platforms.",
    alt: "No-Code/Low-Code Solutions",
  },
  {
    id: 5,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-five.svg`,
    title: "Digital Transformation",
    text: "A comprehensive plan to boost your online presence from building a website, mobile app too getting you visible online on each customer touch point.",
    alt: "Digital Transformation",
  },
  {
    id: 6,
    icon: "",
    title: "Know more",
    text: "",
    alt: "",
  },
];
const servicesDataMobile = [
  {
    id: 1,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-one.svg`,
    title: "Custom Software Development and Support",
    text: "Building custom software to create solutions that cater to each unique requirement.",
    alt: "Custom Software Development and Support",
  },
  {
    id: 2,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-two.svg`,
    title: "AI ML Development Solution",
    text: "Empowering your business with customized AI ML Development Services to convert data into actionable insights enhancing decision-making.",
    alt: "AI-ML Solutions",
  },
  {
    id: 3,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-three.svg`,
    title: "UI & UX Design",
    text: "Crafting intuitive and engaging user interfaces for optimal user experiences.",
    alt: "UI & UX Design",
  },
  {
    id: 4,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-four.svg`,
    title: "No-Code/Low-Code Solutions",
    text: "Accelerate your development process with our no-code and low-code platforms.",
    alt: "No-Code/Low-Code Solutions",
  },
  {
    id: 5,
    icon: `${SERVICE_SOLUTION}/service-solution-icon-five.svg`,
    title: "Digital Transformation",
    text: "A comprehensive plan to boost your online presence from building a website, mobile app too getting you visible online on each customer touch point.",
    alt: "Digital Transformation",
  },
];

const ServiceAndSolutionMain = (props: Props) => {


  return (
    <section>
      <div className="xl:block lg:block md:block hidden">
        <ServiceAndSolutionsSectionForDesktop
          servicesData={servicesData}
          heading={heading}
        />
      </div>
      <div className="xl:hidden lg:hidden md:hidden overflow-x-hidden overflow-y-hidden">
        <Container className="mt-6">
          <SectionHeading
            heading={heading.title}
            desc={heading.content}
            centerText={true}
          />
          <MobileViewCarousel servicesData={servicesDataMobile} />
        </Container>
      </div>
    </section>
  );
};

export default ServiceAndSolutionMain;
