"use client";
import React, { useEffect } from "react";
import Container from "../Container/Container";
import Image from "next/image";
import { SERVICE_SOLUTION } from "@/utils/image-imports";
import AOS from "aos";
import "aos/dist/aos.css";

type Props = {};

const FutureOfWork = (props: Props) => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <section data-aos="zoom-in-up" data-aos-duration="1000" className="mt-20">
      <Container className="relative">
        <div className="relative rounded-[30px] overflow-hidden">
          <div className="relative w-full h-[560px] md:h-[400px]">
            <Image
              src={`${SERVICE_SOLUTION}/future-bg.webp`}
              alt="Banner highlighting access to trained resources for staff augmentation"
              layout="fill"
              objectFit="cover"
              className="rounded-[30px]"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
        <div className="absolute top-0 pb-8 rounded-lg md:rounded-[30px] md:flex md:items-center md:justify-center xl:gap-8 md:gap-4 md:py-2">
          <Image
            src={`${SERVICE_SOLUTION}/future-work.png`}
            alt="Banner for staff augmentation services"
            className="object-cover relative bottom-7"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            width={400}
            height={100}
          />
          <div className="w-[94%] flex flex-col justify-center items-center gap-8 md:w-[45%] xl:w-1/2 md:flex md:flex-col md:justify-center md:items-start relative">
            <h2 className="text-white text-2xl xl:text-3xl font-medium tracking-wider xl:leading-loose text-center md:text-start underline">
              <a href="/docs/e-book.pdf" target="_blank" rel="noopener noreferrer">
                The Future of Work: Remote and Hybrid Solutions
              </a>
            </h2>
            <a
              href="/docs/e-book.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button
                className={`overflow-hidden relative min-w-[161px] min-h-[52px] p-3 bg-white text-btn-primary border-none rounded-md text-lg font-semibold cursor-pointer z-10 group hover:text-white uppercase`}
              >
                Download the e-book
                <span className="absolute w-48 h-32 -top-10 -left-2 bg-progressBar rotate-0 transform scale-x-0 group-hover:scale-x-150 transition-transform group-hover:duration-500 duration-1000 origin-left"></span>
                <span className="absolute w-48 h-32 -top-10 -left-2 bg-complex-gradient rotate-0 transform scale-x-0 group-hover:scale-x-150 transition-transform group-hover:duration-700 duration-700 origin-left"></span>
                <span className="absolute w-48 h-32 -top-10 -left-2 bg-future-gradient rotate-0 transform scale-x-0 group-hover:scale-x-150 transition-transform group-hover:duration-1000 duration-500 origin-left"></span>
                <span
                  className={`group-hover:opacity-100 group-hover:duration-1000 duration-100 opacity-0 absolute text-lg left-3.5 z-10 text-center place-content-center`}
                >
                  Download the e-book
                </span>
              </button>
            </a>
            {/* <a
              href="/docs/e-book.pdf"
              className="text-white underline mt-4 text-center md:text-start"
            >
              Learn more about our solutions in the e-book
            </a> */}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FutureOfWork;
