"use client";
import React, { useEffect } from "react";
import Container from "../Container/Container";
import SectionHeading from "../HeadingComponent/SectionHeading";
import AOS from "aos";
import "aos/dist/aos.css";

const headingData = {
  heading: "Our Blockchain Delivery Process",
  para: "We take a structured and transparent approach to ensure your blockchain projects are secure, scalable, and production-ready",
};

const staffData = [
  {
    title: "Requirement Analysis",
    desc: "We assess your business needs to identify the right blockchain architecture and consensus mechanism",
  },
  {
    title: "Smart Contract Development",
    desc: "Our experts design, code, and audit smart contracts to ensure security and accuracy on-chain",
  },
  {
    title: "Blockchain Integration",
    desc: "We seamlessly integrate blockchain solutions with your existing systems and third-party platforms",
  },
  {
    title: "Testing & Deployment",
    desc: "Rigorous testing across testnets before secure deployment to mainnet ensures a stable launch",
  },
];

const BlockchainExcellence = () => {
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
          heading="Our Blockchain Delivery Process"
          desc="We take a structured and transparent approach to ensure your blockchain projects are secure, scalable, and production-ready"
          centerText={true}
        />
        <div className="w-full flex flex-col gap-3 item-center justify-center md:w-full md:grid md:grid-cols-2 lg:grid lg:grid-cols-3 md:gap-3 xl:flex xl:flex-row xl:gap-6 relative">
          {staffData.map((data: any, index: number) => (
            <div
              data-aos="flip-up"
              data-aos-duration="1000"
              key={index}
              className="p-4 h-[240px] w-full rounded-lg bg-card-gradient flex flex-col gap-3 items-center justify-center relative"
            >
              {/* Step Number */}
              <span className="absolute top-3 left-4 text-3xl font-black text-[#1482FD]/40 leading-none">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h2 className="text-xl text-paragraph text-center mt-4">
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

export default BlockchainExcellence;