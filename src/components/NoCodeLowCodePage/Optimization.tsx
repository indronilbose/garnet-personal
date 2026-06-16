"use client";
import React from "react";
import MobileViewCarousel from "../Carousel/MobileViewCarousel";
import Container from "../Container/Container";
import ServiceAndSolutionsCard from "../ServiceAndSolutions/ServiceAndSolutionCard";
import { SERVICE } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";
type Props = {};

const heading = {
  title: "Accelerate. Optimize. Simplify",
  content: "with Assimilates No-Code, Low-Code Solutions",
};

const servicesData = [
  {
    id: 1,
    icon: `${SERVICE}/code-one.svg`,
    title: "Simplify App Creation without Coding",
    alt: "Simplify App Creation without Coding",
    text: "Build apps using visual tools and drag-and-drop interfaces. Reduce dependency on tech experts.",
  },
  {
    id: 2,
    icon: `${SERVICE}/code-two.svg`,
    title: "Accelerate Development",
    alt: "Accelerate Development",
    text: "Speed up your project timelines with rapid prototyping and deployment. Reduce development efforts and optimise resource bandwidth",
  },
  {
    id: 3,
    icon: `${SERVICE}/code-three.svg`,
    title: "Scalable and Customizable Solutions",
    alt: "Scalable and Customizable Solutions",
    text: "Streamline operations and drive growth without extensive coding knowledge, ensuring your applications stay ahead of the curve.",
  },
  {
    id: 4,
    icon: `${SERVICE}/code-four.svg`,
    title: "Seamless Integration",
    alt: "Seamless Integration",
    text: "Integrate your low-code applications with existing systems for a unified experience.",
  },
];

const Optimization = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <ServiceAndSolutionsCard
          servicesData={servicesData}
          heading={heading}
        />
      </Container>
      <Container className="xl:hidden lg:hidden md:hidden my-16">
        <SectionHeading
          heading="Accelerate. Optimize. Simplify"
          desc="with Assimilates No-Code, Low-Code Solutions"
          centerText={true}
        />
        <MobileViewCarousel servicesData={servicesData} />
      </Container>
    </section>
  );
};

export default Optimization;
