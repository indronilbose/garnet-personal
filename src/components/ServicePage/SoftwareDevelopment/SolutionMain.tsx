"use client";
import MobileViewCarousel from "@/components/Carousel/MobileViewCarousel";
import Container from "@/components/Container/Container";
import React from "react";
import ServiceAndSolutionsCard from "@/components/ServiceAndSolutions/ServiceAndSolutionCard";
import { SERVICE } from "@/utils/image-imports";
import SectionHeading from "@/components/HeadingComponent/SectionHeading";

type Props = {};

const heading = {
  title: "Comprehensive Software Development Services",
  content:
    "We provide enterprise-grade full-spectrum software development solutions driven by innovation and dedicated to exceeding customer expectations.",
};

const servicesData = [
  {
    id: 1,
    icon: `${SERVICE}/service-one.svg`,
    title: "Custom Software Development and Support",
    alt: "Custom Software Development and Support",
    text: "Tailored solutions for web, mobile, and desktop applications, ensuring each product meets unique business needs and user requirements",
  },
  {
    id: 2,
    icon: `${SERVICE}/service-two.svg`,
    title: "Software Maintenance and Support",
    alt: "Software Maintenance and Support",
    text: "Reliable updates, security fixes, and performance enhancements to keep your software running smoothly and securely over time",
  },
  {
    id: 3,
    icon: `${SERVICE}/service-three.svg`,
    title: "Cloud-based Software Development",
    alt: "Cloud-based Software Development",
    text: "Scalable and secure cloud solutions that provide flexibility, reliability, and cost-efficiency for your business operations",
  },
  {
    id: 4,
    icon: `${SERVICE}/service-four.svg`,
    title: "Agile Software Development",
    alt: "Agile Software Development",
    text: "Flexible and iterative methodologies for rapid software deployment, allowing for continuous improvement and fast adaptation to changes",
  },
  {
    id: 5,
    icon: `${SERVICE}/service-five.svg`,
    title: "Software Testing and Quality Assurance",
    alt: "Software Testing and Quality Assurance",
    text: "Seamless integration with existing systems, enhancing functionality and improving efficiency without disrupting current operations",
  },
  {
    id: 6,
    icon: `${SERVICE}/service-six.svg`,
    title: "Product Design and Prototyping",
    alt: "Product Design and Prototyping",
    text: "Innovative and user-friendly design solutions that prioritize user experience and provide a clear vision of the final product",
  },
];

const SolutionMain = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden ">
        <ServiceAndSolutionsCard
          servicesData={servicesData}
          heading={heading}
        />
      </Container>
      <Container className="xl:hidden lg:hidden md:hidden">
        <SectionHeading
          heading={heading.title}
          desc={heading.content}
          centerText={true}
        />
        <MobileViewCarousel servicesData={servicesData} />
      </Container>
    </section>
  );
};

export default SolutionMain;
