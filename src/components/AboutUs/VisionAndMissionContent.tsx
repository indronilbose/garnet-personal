"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

type Props = {
  visionData: any;
};

const VisionAndMissionContent = ({ visionData }: Props) => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (

      <div className="items-center text-center">
        <h3 className="xl:text-3xl md:text-3xl lg:text-3xl text-2xl text-paragraph py-14 font-semibold tracking-wide">
          Vision & Mission
        </h3>
        <div className="xl:flex md:flex lg:flex items-center justify-center xl:gap-14 gap-5">
          {visionData.map((item: any, index: number) => (
            <div
              key={index}
              data-aos="flip-left"
              data-aos-duration="1000"
              className="border border-accordion-border rounded-xl xl:px-5 px-3 lg:px-5 xl:py-7 md:py-7 lg:py-7 py-5 xl:w-[380px] bg-transparent xl:my-0 md:my-0 lg:my-0 my-4 md:w-[450px]"
            >
              <h3 className="text-paragraph text-xl pb-5 font-semibold tracking-wide">
                {item.title}
              </h3>
              <p className=" text-paragraph/75 tracking-wider leading-8 text-lg font-extralight hover:text-white hover:transition-all hover:duration-150">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>
  );
};

export default VisionAndMissionContent;
