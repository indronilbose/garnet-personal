"use client";
import React from "react";
import "react-multi-carousel/lib/styles.css";
import MobileCard from "../ServiceAndSolutions/MobileCard";
import dynamic from "next/dynamic";

const Carousel = dynamic(() => import("react-multi-carousel"), { ssr: false });

type Props = {
  servicesData: any;
};

const MobileViewCarousel = ({ servicesData }: Props) => {
  const responsive = {
    tablet: {
      breakpoint: { max: 768, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <div className="relative rounded-lg">
      <Carousel
        responsive={responsive}
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={3000}
        arrows={false}
        className="rounded-xl h-[350px]"
      >
        {servicesData.map((data: any) => (
          <MobileCard data={data} key={data.id} />
        ))}
      </Carousel>
    </div>
  );
};

export default MobileViewCarousel;
