"use client";
import React, { useEffect } from "react";
import Container from "../Container/Container";
import SectionHeading from "../HeadingComponent/SectionHeading";
import AOS from "aos";
import "aos/dist/aos.css";

const headingData = {
  heading: " Our AI & ML Delivery Process",
  para: "We take a collaborative and data-driven approach to ensure your AI & ML projects deliver exceptional results",
};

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

const Excellence = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <section className="xl:block lg:block md:block overflow-x-hidden mt-20">
      <Container>
        <SectionHeading
          heading="Our AI & ML Delivery Process"
          desc="We take a collaborative and data-driven approach to ensure your AI & ML projects deliver exceptional results"
          centerText={true}
        />
        <div className="w-full flex flex-col gap-3 item-center justify-center md:w-full md:grid md:grid-cols-2 lg:grid lg:grid-cols-3 md:gap-3 xl:flex xl:flex-row xl:gap-6 relative">
          {staffData.map((data: any, index: number) => (
            <div
              data-aos="flip-up"
              data-aos-duration="1000"
              key={index}
              className="p-2 h-[240px] w-full rounded-lg bg-card-gradient flex flex-col gap-3 items-center justify-center"
            >
              <h2 className="text-xl text-paragraph text-center">
                {data.title}
              </h2>
              <p className="text-center text-md text-paragraph/60 font-light hover:text-white transition-all duration-150">
                {data.desc}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Excellence;
