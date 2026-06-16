"use client";
import React, { useState } from "react";
import Container from "../Container/Container";
import CustomDot from "./CustomDot";
import RecognitionCard from "./RecognitionCard";

type Props = {};
const recognitionContent = [
  {
    title: "Industry Acclaim: Assimilate Technologies Leads in Innovation",
    content:
      "Recognized as pioneer in technology solutions, Assimilate is acclaimed for its innovative approach, shaping industry standards",
    type: "Industry Recognition",
  },
  {
    title: "Crafting Digital Marvels: Assimilate's Web Development Mastery",
    content:
      "From intuitive designs to seamless functionality, Assimilate's web solutions set benchmarks for excellence in development.",
    type: "Web Development Excellence",
  },
  {
    title:
      "Empowering Businesses: Assimilate's AI-Driven Solutions Revolutionize Operations",
    content:
      "Harnessing the power of AI, our solutions optimize processes, drive insights,and propel businesses toward unprecedented growth.",
    type: "AI-Driven Business Solutions",
  },
  {
    title: "Agility Redefined: Assimilate's Methodology for Project Success",
    content:
      "With a structured yet flexible approach, we ensure swift adaptation and seamless execution, guaranteeing project success.",
    type: "Agile Project Management",
  },
  {
    title:
      "Customer-Centric Excellence: Assimilate's Commitment to Satisfaction",
    content:
      "At Assimilate, customer satisfaction isn't just a goal, it's our guiding principle, reflected in every interaction and solution delivered.",
    type: "Customer Satisfaction",
  },
  {
    title: "Global Reach, Local Expertise: Assimilate's Impact Knows No Bounds",
    content:
      "Description: With a presence spanning continents, Assimilate's solutions transcend borders, empowering businesses worldwide.",
    type: "Global Impact",
  },
];

const AwardsAndRecognition = (props: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const dotCount = Math.ceil(recognitionContent.length);
  const dotIndexes = Array.from(Array(dotCount).keys());

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <>
      <Container className="mt-20 overflow-x-hidden">
        <h2 className="md:text-3xl text-xl text-white pb-3">
          Award & Recognition
        </h2>
      </Container>
      <section className="bg-complex-gradient md:h-[550px]">
        <Container>
          <div className="xl:flex xl:flex-col xl:justify-center xl:items-center xl:py-[5px] lg:py-36 md:py-36 py-14 xl:px-auto xl:h-[400px] md:h-[400px] lg:h-[400px] h-[350px] transition-all duration-500 ease-in-out">
            <RecognitionCard
              title={recognitionContent[activeIndex].title}
              content={recognitionContent[activeIndex].content}
            />
          </div>
          <div className="flex gap-2 justify-center pb-6">
            {dotIndexes.map((index) => (
              <div className="flex flex-col items-center" key={index}>
                <CustomDot
                  onClick={() => handleDotClick(index)}
                  active={activeIndex === index}
                  type={recognitionContent[index].type}
                />
                <p
                  className={`text-start xl:block lg:hidden md:hidden hidden text-sm text-paragraph hover:cursor-pointer xl:w-44 md:w-[30px] ${
                    activeIndex === index ? "font-bold" : ""
                  }`}
                  onClick={() => handleDotClick(index)}
                >
                  {recognitionContent[index].type}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default AwardsAndRecognition;
