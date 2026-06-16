"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Container from "@/components/Container/Container";
import SectionHeading from "@/components/HeadingComponent/SectionHeading";


const staffData = [
  {
    title: "Data Analysis",
    desc: "We take a collaborative and data-driven approach to ensure your AI & ML projects deliver exceptional results",
  },
  {
    title: "Data Preparation",
    desc: "We meticulously clean and refine your data to ensure accurate and efficient AI model development",
  },
  {
    title: "Data Modeling & Evaluation",
    desc: "Our AI & ML specialists design and test various models to find the best fit for your needs",
  },
  {
    title: "Support & Maintenance",
    desc: "We take a collaborative and data-driven approach to ensure your AI & ML projects deliver exceptional results",
  },
];

const AIMLExcellence = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <section className="overflow-x-hidden">
      <Container>
        <SectionHeading
          heading="How We Deliver AI and ML Excellence"
          desc="We take a collaborative and data-driven approach to ensure your AI & ML projects deliver exceptional results"
          centerText={false}
        />
        <div className="w-full flex flex-col gap-3 item-center justify-center md:grid md:grid-cols-2 md:items-center md:justify-center md:gap-3 xl:flex xl:flex-row xl:items-center xl:justify-center xl:gap-3 xl:py-0 relative">
          {staffData.map((data, index) => (
            <>
              <div
                data-aos="flip-up"
                data-aos-duration="1000"
                key={index}
                className="p-2 h-[240px] xl:w-[240px] xl:h-[240px] lg:h-[240px] md:h-[240px] rounded-lg bg-card-gradient flex flex-col gap-3 items-center justify-center"
              >
                <h1 className="text-xl text-paragraph text-center">
                  {data.title}
                </h1>
                <p className="text-center text-md text-paragraph/60 font-light hover:text-white transition-all duration-150">
                  {data.desc}
                </p>
              </div>
            </>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AIMLExcellence;
