import React from "react";
import "aos/dist/aos.css";

type Props = {
  title: any;
  content: any;
};

const RecognitionCard = ({ title, content }: Props) => {
  return (
    <>
      <div className="transition-all duration-500 ease-in-out xl:flex xl:flex-col xl:justify-center xl:items-center xl:py-[150px] xl:px-auto leading-8 ">
        <h2 className="xl:w-[629px] xl:text-3xl md:text-3xl lg:text-3xl text-2xl md:[] w-full text-paragraph text-center tracking-wide">
          {title}
        </h2>
        <p className="xl:w-[800px] xl:text-medium lg:text-medium text-md font-light text-paragraph/60 text-center pt-2 tracking-wide hover:text-white">
          {content}
        </p>
      </div>
    </>
  );
};

export default RecognitionCard;
