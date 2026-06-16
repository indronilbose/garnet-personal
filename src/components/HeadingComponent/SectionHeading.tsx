"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

type Props = {
  heading: any;
  desc: any;
  centerText: boolean;
  headingClassName?: string;
  descClassName?: string;
};

const SectionHeading = ({ heading, desc, centerText, headingClassName, descClassName }: Props) => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <div
      className={`${centerText
          ? "text-center xl:mx-32" // Centered text mode 
          : "text-left ml-0 md:w-[60%]" // Left-aligned with proper width
        }`}
    >
      <h2
        className={`${headingClassName ? headingClassName : `w-full md:w-60%] text-xl md:text-4xl font-medium tracking-wide text-white ${!centerText ? "text-left" : "mx-auto"
          }`}`} // Ensure heading aligns left if centerText is false
      >
        {heading}
      </h2>
      <p
        className={`${descClassName ? descClassName : `${centerText ? "mx-auto" : "text-left"
          } w-full md:w-[80%] text-paragraph/60 pt-2 hover:text-white transition-all duration-300 xl:mb-6 mb-3`}`}
      >
        {desc}
      </p>
    </div>
  );
};

export default SectionHeading;
