"use client";
import React from "react";
import MobileViewCarousel from "../Carousel/MobileViewCarousel";
import Container from "../Container/Container";
import ServiceAndSolutionsCard from "../ServiceAndSolutions/ServiceAndSolutionCard";
import { SERVICE } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {};

const heading = {
  title: "Impeccable User Experience For Your Brand To Stand Out!",
  content: "",
};

const servicesData = [
  { 
    id: 1,
    icon: `${SERVICE}/wireframesvg.svg`,
    title: "Wireframing",
    alt: "Wireframing",
    text: "Develop clear, structured wireframes to visualize your application's layout and functionality, ensuring a solid foundation for your UI/UX design process",
  },
  {
    id: 2,
    icon: `${SERVICE}/prototype.svg`,
    title: "Prototyping",
    alt: "Prototyping",
    text: "Create interactive prototypes to simulate user interactions, allowing you to test and refine your designs before development, ensuring a smooth user experience",
  },
  {
    id: 3,
    icon: `${SERVICE}/webmobileux.svg`,
    title: "Mobile and Web UI and UX Design",
    alt: "Mobile and Web UI and UX Design",
    text: "Craft visually stunning and user-friendly web interfaces that enhance user engagement and ensure a seamless browsing experience across all devices.",
  },
  {
    id: 4,
    icon: `${SERVICE}/arimage.svg`,
    title: "AR Experience Design",
    alt: "AR Experience Design",
    text: "Flexible and iterative methodologies for rapid software deployment, allowing for continuous improvement and fast adaptation to changes",
  },
  {
    id: 5,
    icon: `${SERVICE}/crossplatform.svg`,
    title: "Cross-platform Experiences Design",
    alt: "Cross-platform Experiences Design",
    text: "Seamless integration with existing systems, enhancing functionality and improving efficiency without disrupting current operations",
  },
  {
    id: 6,
    icon: `${SERVICE}/uxconsulting.svg`,
    title: "UI and UX Consulting",
    alt: "UI and UX Consulting",
    text: "Innovative and user-friendly design solutions that prioritize user experience and provide a clear vision of the final product",
  },
];

const UserExperience = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <ServiceAndSolutionsCard
          servicesData={servicesData}
          heading={heading}
        />
      </Container>
      <Container className="xl:hidden lg:hidden md:hidden mt-20">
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

export default UserExperience;
