"use client";
import React from "react";
import ServiceAndSolutionsCard from "../ServiceAndSolutions/ServiceAndSolutionCard";
import Container from "../Container/Container";
import MobileViewCarousel from "../Carousel/MobileViewCarousel";
import { SERVICE } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";
import Image from "../../../public/Partner-icon/container_one.svg";
import ImageTwo from "../../../public/Partner-icon/container_two.svg";
import ImageThree from "../../../public/Partner-icon/container_three.svg";

type Props = {};

const heading = {
  title: "Why Partner With Us?",
  content: "",
};

const featuresData = [
  {
    id: 1,
    icon: Image,
    title: "Expand Your Portfolio",
    alt: "Expand Your Portfolio",
    text: "Access cutting-edge ERP and AI solutions to offer comprehensive digital transformation services to your clients.",
  },
  {
    id: 2,
    icon: ImageTwo,
    title: "Generate Recurring Income",
    alt: "Generate Recurring Income",
    text: "Build sustainable revenue streams through commissions, referrals, and long-term client relationships.",
  },
  {
    id: 3,
    icon: ImageThree,
    title: "Backed by Experts",
    alt: "Backed by Experts",
    text: "Leverage our technical expertise and industry knowledge to deliver exceptional results for your customers.",
  },
];

const PartnerFeatures = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="xl:block lg:block md:block hidden">
        <ServiceAndSolutionsCard
          servicesData={featuresData}
          heading={heading}
        />
      </Container>

      <Container className="xl:hidden lg:hidden md:hidden">
        <SectionHeading
          heading={heading.title}
          desc={heading.content}
          centerText={true}
        />
        <MobileViewCarousel servicesData={featuresData} />
      </Container>
    </section>
  );
};

export default PartnerFeatures;
