import React from "react";
import FeatureCard from "./FeatureCard";
import "react-multi-carousel/lib/styles.css";
import CustomArrowLeft from "./CustomArrowLeft";
import CustomArrowRight from "./CustomArrowRight";
import dynamic from "next/dynamic";

const Carousel = dynamic(()=>import("react-multi-carousel"),{ssr : false})

type Props = {
  hrmsCardData: any
};

const FeaturesCarousel = ({ hrmsCardData }: Props) => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 1024 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 1024, min: 768 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 768, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <div className="w-full max-w-screen-2xl carousel-container">
      <Carousel
        responsive={responsive}
        infinite={true}
        centerMode={true}
        showDots={true}
        autoPlay={true}
        containerClass="pb-14"
        dotListClass="custom-dot-list-style"
        customLeftArrow={<CustomArrowLeft />}
        customRightArrow={<CustomArrowRight />}
        className="overflow-y-hidden"
      >
        {hrmsCardData.map((data: any, index: any) => (
          <FeatureCard image={data.image} title={data.title} key={index} alt={data.alt} />
        ))}
      </Carousel>
    </div>
  );
};

export default FeaturesCarousel;
