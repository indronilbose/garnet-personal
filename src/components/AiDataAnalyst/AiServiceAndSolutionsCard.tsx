"use client";
import React, { useEffect } from "react";

import AOS from "aos";
import "aos/dist/aos.css";
import SectionHeading from "../HeadingComponent/SectionHeading";
import AiIconTitleCard from "./AiIconTitleCard";

type Props = {
  servicesData: any;
  heading: any;
};

const AiServiceAndSolutionsCard = ({ servicesData, heading }: Props) => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center">
      <SectionHeading
          heading={heading.title}
          desc={heading.content}
          centerText={true}
        />
      <div className="w-full grid grid-cols-1 xl:grid-cols-3 md:grid-cols-2 md:items-center md:justify-center lg:grid-cols-3 md:gap-8 gap-4 relative">
        <AiIconTitleCard servicesData={servicesData} />
      </div>
    </div>
  );
};

export default AiServiceAndSolutionsCard;
