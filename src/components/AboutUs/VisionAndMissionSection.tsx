import Image from "next/image";
import React from "react";
import { ABOUT_US } from "@/utils/image-imports";
type Props = {
  id: any;
  onClick: any;
};

const visionData = [
  {
    title: "Vision",
    content:
      "To be the leading provider of innovative and transformative IT solutions that empower businesses worldwide",
  },
  {
    title: "Mission",
    content:
      "To deliver custom, high-quality IT services and solutions that drive efficiency, growth, and success for our clients",
  },
];

const VisionAndMissionSection = ({ id, onClick }: Props) => {
  return (
    <section className="mt-15 mb-28 md:mt-20 md:mb-40" id={id} onClick={onClick}>
      <div className="relative">
        <Image
          src={`${ABOUT_US}/image-two.webp`}
          alt="Assimilate Technologies' Vision and Mission"
          className="absolute xl:w-full xl:block lg:block md:hidden hidden xl:h-[450px] lg:h-[450px]"
          width={1180}
          height={497}
        />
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
                className="border-2 border-accordion-border rounded-xl xl:px-5 px-3 lg:px-5 xl:py-7 md:py-7 lg:py-7 py-5 xl:w-[380px] bg-transparent xl:my-0 md:my-0 lg:my-0 my-4 md:w-[450px]"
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
      </div>
    </section>
  );
};

export default VisionAndMissionSection;
