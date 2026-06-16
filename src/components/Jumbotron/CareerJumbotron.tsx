"use client";
import React from "react";
import Container from "../Container/Container";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

type Props = {
  bgImage: any;
  title: string;
  description: string;
  // buttonText: string;
  linkHref: string;
  margin: string;
};

const CareerJumbotron = ({
  bgImage,
  title,
  description,
  // buttonText,
  linkHref,
  margin,
}: Props) => {
  return (
    <section className="mt-20 ">
      <Container className="relative">
        <div className="relative bg-[#03142C] rounded-[30px] overflow-hidden shadow-lg">
          <div className="relative w-full h-[400px] md:h-[400px]">
            <Image
              src={bgImage}
              alt={title}
              layout="fill"
              objectFit="cover"
              className="rounded-[30px]"
            />
            <div className="absolute inset-0 bg-staff-gradient opacity-35 rounded-[30px]"></div>
          </div>
          <div className="absolute inset-0 z-10 flex flex-col justify-center items-start gap-2 px-6 py-6 md:flex md:flex-row md:items-center md:justify-between md:px-10">
            <div className="xl:w-[55%] flex flex-col justify-center items-start">
              <h3 className="text-white text-2xl md:text-4xl font-medium mb-4">
                {title}
              </h3>
              <p className="text-paragraph/60 text-base md:text-lg mb-4 md:w-[100%] md:leading-loose hover:text-white transition-all duration-300">
                {description}
              </p>
            </div>
            <div className="flex flex-col">
              {/* <Link href="/company/contact-us">
                <button className="border border-white text-white py-3 my-5 px-6 rounded-lg text-lg font-medium min-w-[167px] min-h-[52px]">
                 Contact Us
                </button>
              </Link> */}

              <Link
                href="/company/contact-us"
                className="border border-white text-white py-3 my-5 px-6 rounded-lg text-lg font-medium min-w-[167px] min-h-[52px] inline-flex items-center justify-center"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CareerJumbotron;
