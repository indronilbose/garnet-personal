"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Container from "../Container/Container";
import TestimonialCarousel from "./TestimonialCarousel";
import CustomLeftArrow from "../Carousel/CustomLeftArrow";
import CustomRightArrow from "../Carousel/CustomRightArrow";

type Props = {};

const cardsData = [
  {
    id: 1,
    client: "Regina Miles",
    role: "VP Technology, Global Logistics Firm",
    image: "/corecompanies/companylogo/person.png",
    description:
      "Assimilate didn’t just implement technology they re-engineered how we think about operations. Their AI-driven architecture brought clarity, speed, and resilience to systems we struggled with for years.",
  },
  {
    id: 2,
    client: "Ananya Sharma",
    role: "VP — Data & Strategy, Enterprise Technology Group",
    image: "/corecompanies/companylogo/person.png",
    description:
      "We moved from fragmented reporting to a unified intelligence layer. Assimilate's engineering depth and platform thinking enabled us to make faster, data-backed decisions across multiple business units.",
  },
  {
    id: 3,
    client: "Vikram Desai",
    role: "Director — Digital Transformation, Manufacturing Enterprise",
    image: "/corecompanies/companylogo/person.png",
    description:
      "The level of precision and scalability Assimilate brings is exceptional. Their systems seamlessly integrated into our existing infrastructure while unlocking automation we couldn't achieve internally.",
  },
];

const Testimonials = (props: Props) => {
  const carouselRef = useRef<any>(null);
  const [itemsPerSlide, setItemsPerSlide] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalSlides = Math.ceil(cardsData.length / itemsPerSlide);
  const isPrevDisabled = currentIndex === 0;
  const isNextDisabled = currentIndex >= totalSlides - 1;

  const currentTestimonial = cardsData[currentIndex];

  return (
    <section className="relative bg-white py-12 md:py-20">
      <Container className="max-w-[1728px] px-3 md:px-6 xl:px-0">
        <div className="mx-auto w-full max-w-[1370px] rounded-[32px] md:rounded-[50px] bg-white px-6 py-10 md:px-12 md:py-16 xl:px-[100px] xl:py-[100px] border border-gray-100 shadow-sm">
          {/* Header Row: Title and Navigation */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 md:mb-16 gap-6">
            <h2 className="[font-family:'Satoshi_Variable',sans-serif] text-3xl md:text-4xl lg:text-[56px] font-medium leading-[1.2] tracking-tight text-[#040404]">
              Testimonials
            </h2>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={isPrevDisabled}
                className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-[#040404]/20 transition-all hover:bg-[#040404] hover:text-white disabled:opacity-30"
              >
                <span className="sr-only">Previous</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                onClick={() => setCurrentIndex((prev) => Math.min(cardsData.length - 1, prev + 1))}
                disabled={isNextDisabled}
                className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-[#040404] transition-all hover:bg-[#040404] hover:text-white disabled:opacity-30"
              >
                <span className="sr-only">Next</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Testimonial Body */}
          <div className="relative">
            {/* Top Quote Icon */}
            <div className="absolute -top-10 -left-4 md:-top-12 md:-left-16 xl:-left-20">
              <Image
                src="/corecompanies/companylogo/toptestimonial.png"
                alt="Quote Open"
                width={70}
                height={55}
                className="w-10 h-auto md:w-[70px] opacity-100"
              />
            </div>

            {/* Quote Content */}
            <div className="relative z-10 pt-6 md:pt-8">
              <p className="[font-family:'Satoshi_Variable',sans-serif] text-lg md:text-2xl lg:text-[32px] xl:text-[40px] font-normal leading-[1.3] md:leading-[1.2] tracking-tight text-[#040404]">
                {currentTestimonial.description}
              </p>

              {/* Bottom Quote Icon (Floating bottom-right of the text block) */}
              <div className="flex justify-end -mt-2 md:-mt-4 mr-0 md:-mr-10 xl:-mr-16">
                <Image
                  src="/corecompanies/companylogo/bottomtestimonial.png"
                  alt="Quote Close"
                  width={70}
                  height={55}
                  className="w-10 h-auto md:w-[70px] opacity-100"
                />
              </div>

              {/* Author Info */}
              <div className="mt-6 md:mt-8 flex items-center gap-4">
                <div className="h-12 w-12 md:h-16 md:w-16 overflow-hidden rounded-full transition-transform hover:scale-105">
                  <Image
                    src={currentTestimonial.image}
                    alt={currentTestimonial.client}
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="[font-family:'Satoshi_Variable',sans-serif]">
                  <h4 className="text-lg md:text-xl font-medium text-[#040404]">
                    {currentTestimonial.client}
                  </h4>
                  <p className="text-xs md:text-sm text-[#4c5666]">
                    {currentTestimonial.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
