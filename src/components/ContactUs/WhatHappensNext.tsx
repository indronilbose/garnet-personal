"use client";
import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import { CONTACT } from "@/utils/image-imports";
type Props = {};

const data = [
  {
    icon: `${CONTACT}/contact-icon.svg`,
    title: "Initial Consultation",
    desc: "Our experts will connect with you within 24 hours to understand your project requirements and discuss potential solutions",
    alt:"Initial Consultation Icon"
  },
  {
    icon: `${CONTACT}/planning.svg`,
    title: "Collaborative Planning",
    alt:"Collaborative Planning Icon",
    desc: "We'll work closely with you to gather detailed requirements, define project objectives, and identify the best approach for your business",
  },
  {
    icon: `${CONTACT}/project-estimate.svg`,
    title: "Proposal and Project Estimate",
    alt: "Proposal and Project Estimate",
    desc: "Based on our discussions, we'll present a clear project proposal outlining the scope of work, timeline, and investment",
  },
];

const WhatHappensNext = (props: Props) => {

  return (
    <section className="mt-[80px] md:mt-[90px] lg:mt-[103px] xl:mt-[103px]">
      <Container className="flex flex-col items-center justify-center gap-6">
        <div
          className="w-full flex flex-col items-center"
        >
          <h2 className="text-center text-xl md:text-3xl text-white font-medium tracking-wide">
            What Happens Next?
          </h2>
        </div>

        <div className="w-full flex flex-col lg:flex-row items-stretch justify-center gap-6 py-10">
          {data.map((item: any, index: any) => (
            <div
              key={index}
              className="w-full flex flex-col items-center justify-start gap-3 p-4 h-full"
            >
              <Image src={item.icon} alt={item.alt} width="73" height="80" />
              <h3 className="text-white text-xl font-light text-center">{item.title}</h3>
              <p className="text-paragraph/60 text-base font-light text-center w-[80%] hover:text-white transition-all duration-300 flex-grow">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhatHappensNext;
