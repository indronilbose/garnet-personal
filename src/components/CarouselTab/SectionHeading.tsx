import React from "react";

type Props = {
  headingData: any;
};

const SectionHeading = ({ headingData }: Props) => {
  return (
    <div>
      {headingData.map((data: any, index: number) => (
        <div
          key={index}
          className="w-full flex flex-col items-center justify-center gap-3 pb-3 pt-3"
        >
          <h2 className="w-full text-center text-xl md:text-3xl text-white font-medium tracking-wide">
            {data.title}
          </h2>
          <p className="text-paragraph/60 text-center md:w-[60%] font-light hover:text-white transition-all duration-300 xl:mb-7 mb-3">
            {data.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SectionHeading;
