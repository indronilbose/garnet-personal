"use client";
import React, { useEffect } from "react";
import Container from "../Container/Container";
import IconTitleTextCard from "./IconTitleTextCard";
import AOS from "aos";
import "aos/dist/aos.css";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {
  servicesData: any;
  heading: any;
};

const ServiceAndSolutionsSectionForDesktop = ({
  servicesData,
  heading,
}: Props) => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <div className="md:my-20 my-8">
      <Container className="flex flex-col items-center justify-center">
        <SectionHeading
          heading={heading.title}
          desc={heading.content}
          centerText={true}
        />
        <div className="w-full pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-8 gap-4">
          <IconTitleTextCard servicesData={servicesData} />
        </div>
      </Container>
    </div>
  );
};

export default ServiceAndSolutionsSectionForDesktop;
