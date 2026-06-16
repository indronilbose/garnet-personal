"use client";
import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Container from "../Container/Container";
import CarouselComponent from "../Carousel/CarouselComponent";
import CustomLeftArrow from "../Carousel/CustomLeftArrow";
import CustomRightArrow from "../Carousel/CustomRightArrow";
import dynamic from "next/dynamic";
// import Button from "../Button/Button";

const Button = dynamic(
  () => import("../Button/Button"),
  {
    ssr: false,
  }
);

type Props = {
  cardsData: any;
  leftSectionData: any;
  className?: string;
};

const CarouselWithProgressBar = ({
  cardsData,
  leftSectionData,
  className,
}: Props) => {
  const carouselRef = useRef<any>(null);
  const [itemsPerSlide, setItemsPerSlide] = useState(2);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [width, setWidth] = useState<number>(0);
  const usePathName = usePathname();

  const totalSlides = Math.ceil(cardsData.length / itemsPerSlide);
  const progressPercentage = (currentIndex / (totalSlides - 2)) * 100;

  const mobileProgressPercentage = (currentIndex / (totalSlides - 1)) * 100;

  const isPrevDisabled = currentIndex === 0;
  const isNextDisabled = currentIndex >= totalSlides - 2;
  const isMobileNextDisabled = currentIndex >= totalSlides - 1;



  useEffect(() => {
    const updateWidth = () => setWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <section
      className={`relative py-10 mt-[80px] md:mt-[90px] bg-complex-gradient ${className || ""
        }`}
    >
      <Container className="md:p-6 md:text-start md:flex md:items-center md:justify-start md:gap-4">
        <div
          className="xl:w-[45%]"
          data-aos="zoom-in"
          data-aos-duration="1000"
        >
          <h2 className="text-3xl font-semibold mb-4 text-white tracking-wide">
            {leftSectionData?.title}
          </h2>
          <p className="text-base font-light mb-6 text-paragraph/60 hover:text-white transition-all duration-300">
            {leftSectionData?.desc}
          </p>
          <p className="text-base font-light mb-6 text-paragraph/60 hover:text-white transition-all duration-300">
            {leftSectionData?.detail}
          </p>
          {usePathName === "/services/ui-ux/" ||
            usePathName === "/services/lowcode-nocode/" ||
            usePathName === "/services/software-maintenance/" ? (
            <p></p>
          ) : (
            <Button
              buttonText={leftSectionData.btnText}
              link={leftSectionData.btnLink}
              spanMargin="left-6"
            />
          )}
        </div>
        <CarouselComponent
          ref={carouselRef}
          cardsData={cardsData}
          setCurrentIndex={setCurrentIndex}
          setItemsPerSlide={setItemsPerSlide}
        />
      </Container>
      <Container className="">
        <div className="relative bottom-0 left-0 right-0 xl:relative xl:top-5 top-11 h-[4px] bg-white/15 xl:w-[85%] w-[60%] md:block md:relative md:top-5 md:w-[80%]">
          {width <= 1024 ? (
            <>
              <div
                className="h-[4px] bg-progressBar transition-all duration-500 w-[60%]"
                style={{ width: `${mobileProgressPercentage}%` }}
              ></div>
            </>
          ) : (
            <>
              <div
                className="h-[4px] bg-progressBar transition-all duration-500 w-[60%] md:w-[80%] xl:w-[85%]"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </>
          )}
        </div>
        <div className="relative flex items-center p-10 md:p-4">
          <CustomLeftArrow
            onClick={() => carouselRef.current?.previous()}
            disabled={isPrevDisabled}
          />
          <CustomRightArrow
            onClick={() => carouselRef.current?.next()}
            disabled={width <= 1024 ? isMobileNextDisabled : isNextDisabled}
          />
        </div>
      </Container>
    </section>
  );
};

export default CarouselWithProgressBar;
