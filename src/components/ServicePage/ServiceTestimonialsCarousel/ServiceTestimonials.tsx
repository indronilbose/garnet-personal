"use client";
import React, { useRef } from "react";
import Container from "../../Container/Container";
import ServiceTestimonialsCarousel from "./ServiceTestimonialsCarousel";
import { STAFF_AUG } from "@/utils/image-imports";
type Props = {};

const cardsData = [
  {
    image: `${STAFF_AUG}/car-image-one.png`,
    btnText: "NGOs/CSOs",
    alt:"NGOs and CSOs Sector Solutions/CSOs"
  },
  {
    image: `${STAFF_AUG}/staff-image-two.webp`,
    btnText : "Fintech",
    alt:"Fintech Industry Expertise"
  },
  {
    image:  `${STAFF_AUG}/staff-image-three.webp`,
    btnText : "Healthcare",
    alt:"Healthcare Sector Expertise"
  },
  {
    image: `${STAFF_AUG}/staff-image-four.webp`,
    btnText : "Edtech",
    alt:"Edtech Industry Expertise"
  },
  {
    image: `${STAFF_AUG}/staff-image-five.webp`,
    btnText : "E-commerce",
    alt:"E-commerce Sector Solutions"
  },
  {
    image: `${STAFF_AUG}/staff-image-six.webp`,
    btnText : "Hospitality",
    alt:"Hospitality Industry Expertise"
  },
  {
    image: `${STAFF_AUG}/staff-image-seven.webp`,
    btnText : "Supply Chain",
    alt:"Supply Chain Management Expertise"
  },
];

const ServiceTestimonials = (props: Props) => {
  const carouselRef = useRef<any>(null);

  return (
    <section className="relative xl:py-2 md:py-2 lg:py-2 py-4 mt-20 md:hidden xl:block lg:block block overflow-auto overflow-y-hidden overflow-x-hidden md:h-full bg-card-gradient">
      <Container className="relative xl:py-10 top-0 inset-0 md:p-6 md:text-start md:flex md:items-center md:justify-start md:gap-4 overflow-visible">
        <div className="xl:min-w-[400px] ">
          <h2 className="text-3xl font-semibold mb-4 text-white">
            Serving Diverse Industries
          </h2>
          <p className="text-base font-light mb-6 text-paragraph/60 hover:text-white transition-all duration-300">
            Providing tailored solutions across various sectors
          </p>
        </div>
        <div className="relative xl:w-[71%] md:w-[50%] lg:w-[78%] w-full mt-4 border-0 rounded-lg">
          <ServiceTestimonialsCarousel
            ref={carouselRef}
            cardsData={cardsData}
          />
        </div>
      </Container>
    </section>
  );
};

export default ServiceTestimonials;
