"use client";
import Image from "next/image";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ABOUT_US } from "@/utils/image-imports";
type Props = {
  id: string;
  onClick: () => void;
};

const WhoWeAre = ({ id, onClick }: Props) => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <section className="pt-20 xl:pt-28" id={id} onClick={onClick}>
        <div className="flex flex-col lg:flex-row justify-between gap-0 md:gap-10 overflow-x-hidden">
          <div data-aos="fade-right" data-aos-duration="1000" className="my-10">
            <h3 className="text-3xl font-semibold text-paragraph">
              Who We Are
            </h3>
            <p className="text-sm mt-2 text-paragraph/60 hover:text-white transition-all duration-300">
              Innovative IT Solutions Provider
            </p>
            <p className="my-4 leading-8 tracking-wider text-paragraph/60 hover:text-white transition-all duration-300">
              Assimilate Technologies is an IT solutions provider specializing
              in custom software development and global IT services. We offer a
              wide range of services including AI-ML solutions, UI/UX design,
              no-code/low-code platforms, and digital transformation. Our ready
              platforms streamline business operations in various sectors such
              as ERP, HRMS, healthcare, real estate, and distribution
              management.
            </p>
          </div>
          <Image
            data-aos="fade-left"
            data-aos-duration="1000"
            src={`${ABOUT_US}/image-one.webp`}
            alt="Provider of Innovative IT Solutions"
            width={540}
            height={464}
          />
        </div>
    </section>
  );
};

export default WhoWeAre;
