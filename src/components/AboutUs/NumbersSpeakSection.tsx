import Image from "next/image";
import React, { useEffect } from "react";
import CountUp from "react-countup";
import { ABOUT_US } from "@/utils/image-imports";

import AOS from "aos";
import "aos/dist/aos.css";

type Props = {
  numbersData: any;
  numberDataTitle: any;
  id: any;
  onClick: any;
};

const NumbersSpeakSection = ({
  numbersData,
  numberDataTitle,
  id,
  onClick,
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
    <div
      className="xl:flex xl:flex-row xl:justify-start xl:items-start text-white mt-24 mb-8"
      id={id}
      onClick={onClick}
    >
      <div className="text-white xl:w-full">
        <p
          data-aos="zoom-in"
          data-aos-duration="1000"
          className="py-7 tracking-wider font-semibold text-xl leading-10"
        >
          {numberDataTitle.title}
        </p>
        <div className="grid grid-cols-2 xl:grid-cols-3 xl:w-[650px]">
          {numbersData.map((item: any, index: number) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-duration="1000"
              className="py-3"
            >
              <p className="text-3xl py-3">
                <CountUp start={0} end={item.number} />
                <span>{`${item.count}${item.sign}`}</span>
              </p>
              <p className="uppercase text-md text-paragraph/60">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
      <Image
        data-aos="zoom-in"
        data-aos-duration="1000"
        src={`${ABOUT_US}/globe-new-removebg-preview.png`}
        alt="Tailored IT Solutions Making a Significant Impact"
        className="-my-24 xl:block mt-0.5 object-left md:mt-0"
        width="467"
        height="467"
      />
    </div>
  );
};

export default NumbersSpeakSection;
