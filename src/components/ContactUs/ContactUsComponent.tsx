"use client";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import Container from "../Container/Container";
import AOS from "aos";
import "aos/dist/aos.css";
import ApplyNowButton from "../CareerPage/ApplyNowButton";
import MainConsultation from "./ConsultationSchedule/MainConsultation";

type Props = {
  image: any;
  title: string;
  description: string;
  buttonText: any;
  margin: string;
  alt:any
};

const ContactUsComponent = ({
  image,
  title,
  description,
  alt
}: Props) => {

  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);
  
  const applyNowFormRef = useRef<HTMLDivElement | null>(null);

  const handleApplyNowClick = () => {
    if (applyNowFormRef.current) {
      applyNowFormRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section>
      <div className="relative flex items-center justify-center overflow-hidden md:min-h-[600px] min-h-[370px] md:w-full">
        <Image
          src={image}
          alt={alt}
          className="absolute inset-0 md:object-cover md:w-full w-full h-full"
          width={1200}
          height={700}
        />
        <Container className="absolute top-[15%] flex flex-col items-center justify-center gap-4 xl:gap-2 md:top-[25%]">
          <h1
            data-aos="fade-right"
            data-aos-duration="1000"
            className="text-2xl font-semibold w-[100%] text-center text-white md:text-5xl xl:w-[70%] md:w-[80%] md:leading-tight"
          >
            {title}
          </h1>

          <p
            data-aos="fade-right"
            data-aos-duration="1000"
            className="w-full text-sm text-paragraph/60 font-extralight tracking-wide md:text-[18px] text-center xl:w-[50%] hover:text-white transition-all duration-300 xl:leading-7"
          >
            {description}
          </p>
          <div
            data-aos="fade-right"
            data-aos-duration="1000"
            className="xl:mt-3"
          >
            <ApplyNowButton
              buttonText={"Schedule a call"}
              onClick={handleApplyNowClick}
              spanMargin="left-4"
            />
          </div>
        </Container>
      </div>
      <div
        id={"mainConsultation"}
        ref={applyNowFormRef}
        className="xl:mt-5"
      >
        <MainConsultation />
      </div>
    </section>
  );
};

export default ContactUsComponent;
