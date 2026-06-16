"use client";
import Container from "@/components/Container/Container";
import React, { useEffect } from "react";
import ServiceAndSolutionsCard from "@/components/ServiceAndSolutions/ServiceAndSolutionCard";
import MobileViewCarousel from "@/components/Carousel/MobileViewCarousel";
import AOS from "aos";
import "aos/dist/aos.css";
import { SERVICE } from "@/utils/image-imports";
import SectionHeading from "@/components/HeadingComponent/SectionHeading";
type Props = {};

const heading = {
  title: "Understanding Software Maintenance And Support",
  content:
    "Explore our wide range of software maintenance and support strategies designed to meet your specific needs",
};

const servicesData = [
  {
    id: 1,
    icon: `${SERVICE}/maintenance-one.svg`,
    title: "Corrective Maintenance",
    alt: "Corrective Maintenance",
    text: "Swiftly address software bugs and defects, ensuring smooth operation and minimizing disruptions to your business activities by resolving issues promptly and effectively",
  },
  {
    id: 2,
    icon: `${SERVICE}/maintenance-two.svg`,
    title: "Adaptive Maintenance",
    alt: "Adaptive Maintenance",
    text: "Update and modify your software to adapt to changing environments, including hardware and software upgrades, regulatory changes, and new operating systems, ensuring continued compatibility",
  },
  {
    id: 3,
    icon: `${SERVICE}/maintenance-three.svg`,
    title: "Perfective Maintenance",
    alt: "Perfective Maintenance",
    text: "Enhance your software’s features and performance, focusing on user experience and system efficiency, to improve overall functionality and meet evolving user demands",
  },
  {
    id: 4,
    icon: `${SERVICE}/maintenance-four.svg`,
    title: "Preventive Maintenance",
    alt: "Preventive Maintenance",
    text: "Implement proactive measures to prevent future issues, identifying potential problems before they arise, and ensuring the long-term reliability and stability of your software systems.",
  },
];

const SoftwareMaintenanceCard = (props: Props) => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <section className="overflow-hidden mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <ServiceAndSolutionsCard
          servicesData={servicesData}
          heading={heading}
        />
      </Container>
      <div className="xl:hidden lg:hidden md:hidden">
        <Container>
          <SectionHeading
            heading={heading.title}
            desc={heading.content}
            centerText={true}
          />
          <MobileViewCarousel servicesData={servicesData} />
        </Container>
      </div>
    </section>
  );
};

export default SoftwareMaintenanceCard;
