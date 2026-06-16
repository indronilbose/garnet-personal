"use client";
import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

type Props = {};

const countUpData = [
  {
    id: 1,
    title: "Years of Experience",
    endValue: 7,
    sign: "+",
  },
  {
    id: 2,
    title: "Satisfied Enterprise Customers",
    endValue: 300,
    sign: "+",
  },
  {
    id: 3,
    title: "Return Clients",
    endValue: 98,
    sign: "%",
  },
  {
    id: 4,
    title: "Successful Projects",
    endValue: 250,
    sign: "+",
  },
];

const LeftSection = (props: Props) => {

  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });


  return (
    <div className="w-full flex flex-col item-start justify-start gap-3">
      <h2
        className="w-full text-xl md:text-3xl text-white font-medium tracking-wide"
      >
        Achieve Faster ROI. Accelerate Growth. Drive Measurable Results
      </h2>
      <p
        className="text-paragraph/50 pt-2 xl:text-lg font-extralight md:w-[90%] hover:text-white transition-all duration-150"
      >
        By partnering with Assimilate Technologies, you gain access to a
        comprehensive suite of IT solutions and services.
      </p>
      <div ref={ref} className="relative w-full grid grid-cols-2 gap-4 items-start justify-start md:py-4">
        {countUpData.map((item: any) => (
          <div
            key={item.id}
            className="flex flex-col items-start justify-center gap-2 md:gap-4 py-8 text-paragraph"
          >
            <h4 className="text-5xl font-light">
            {inView && <CountUp start={0} end={item.endValue} />}
              <span>{item.sign}</span>
            </h4>
            <p className="text-md md:text-lg font-extralight text-paragraph/60 hover:text-white transition-all duration-300 md:w-[80%]">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeftSection;
