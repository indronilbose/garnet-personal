"use client";
import React, { useEffect } from "react";
import Container from "../Container/Container";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {
  cardData: any;
  heading: string;
  description: string;
};

const GridCardComponentTwo = ({ cardData, heading, description }: Props) => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <div className="max-w-screen-2xl xl:max-w-screen-xl lg:max-w-screen-lg mt-20">
      <Container>
        <SectionHeading
          heading={heading}
          desc={description}
          centerText={true}
        />
        <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 md:gap-6 gap-4 xl:flex xl:flex-wrap xl:items-center xl:justify-center pt-4">
          {cardData.map((data: any, index: number) => (
            <div
              data-aos="flip-left"
              data-aos-duration="1000"
              key={index}
              className="w-full h-[250px] flex flex-col items-center justify-center gap-4 xl:gap-2 p-4 border border-form-border-color rounded-lg xl:w-[280px] xl:h-[214px] transition duration-300 ease-in-out hover:border-form-border-color hover:shadow-md hover:shadow-blue-500/50 hover:border-2"
            >
              {data.icon && (
                <Image
                  src={data.icon}
                  alt={data.alt}
                  width={50}
                  height={50}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                />
              )}
              <h4 className="text-white text-xl text-center">{data.heading}</h4>
              <p className="text-paragraph/60 w-full text-md font-light text-center hover:text-white transition-all duration-150">
                {data.title}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default GridCardComponentTwo;
