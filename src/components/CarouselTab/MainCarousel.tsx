import dynamic from "next/dynamic";
import Image from "next/image";
import React from "react";
// import Carousel from "react-multi-carousel";

const Carousel = dynamic(()=>import("react-multi-carousel"),{ssr : false})

type Props = {
  imageData: any;
};

const MainCarousel = ({ imageData }: Props) => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <div className="">
      <Carousel
        responsive={responsive}
        centerMode={true}
        showDots={false}
        arrows={false}
        infinite={true}
        autoPlay={true}
        // customLeftArrow={<CustomArrowLeft />}
        // customRightArrow={<CustomArrowRight />}
        containerClass="md:my-20 my-4"
        itemClass="flex justify-center items-center"
      >
        {imageData.map((data: any) => (
          <div
            className="md:mx-8 mx-4 flex items-center justify-center w-full h-[150px]"
            key={data.id}
          >
            <Image
              src={data.image}
              alt={data.alt}
              className="mix-blend-color-burn"
              width={300}
              height={200}
              objectFit="contain"
              loading="lazy"
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default MainCarousel;
