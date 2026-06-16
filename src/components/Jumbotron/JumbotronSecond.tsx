"use client";
import React, { useEffect } from "react";
import Container from "../Container/Container";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import dynamic from "next/dynamic";

const Button = dynamic(() => import("../Button/Button"), { ssr: false });

type Props = {
  bgImage: any;
  title: string;
  description: string;
  buttonText: string;
  linkHref: string;
  margin: string;
  alt: string;
};

const JumbotronSecond = ({
  bgImage,
  title,
  description,
  buttonText,
  linkHref,
  margin,
  alt,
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
    <section className="mt-20">
      <Container className="relative">
        <div
          data-aos="zoom-in-up"
          data-aos-duration="1000"
          className="relative bg-[#03142C] rounded-[30px] overflow-hidden shadow-lg"
        >
          <div className="relative w-full h-[400px] rounded-[30px]">
            <Image
              src={bgImage}
              alt={alt}
              layout="fill"
              objectFit="cover"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-staff-gradient opacity-35 rounded-[30px]"></div>
          </div>
          <div className="absolute inset-0 z-10 flex flex-col justify-center items-start gap-2 px-6 py-6 md:flex-row md:items-center md:justify-between md:px-10">
            <div className="md:w-[55%] flex flex-col justify-center items-start">
              <h2 className="text-white text-2xl md:text-4xl font-medium mb-4">
                {title}
              </h2>
              <p className="text-paragraph/60 text-base md:text-lg mb-4 md:leading-loose hover:text-white transition-colors duration-300">
                {description}
              </p>
            </div>
            <Button
              buttonText={buttonText}
              link={linkHref}
              spanMargin={margin}
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default JumbotronSecond;
