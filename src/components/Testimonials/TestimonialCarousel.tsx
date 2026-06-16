"use client";
import React, { ForwardedRef, forwardRef, useEffect, useRef } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import TestimonialCard from "./TestimonialCard";

type Props = {};

interface CardData {
  client: string;
  description: string;
  id: number;
}

interface CarouselComponentProps {
  ref?: ForwardedRef<any>;
  cardsData: CardData[];
  setCurrentIndex: any;
  setItemsPerSlide: any;
}

const TestimonialCarousel = forwardRef<any, CarouselComponentProps>(
  ({ cardsData, setCurrentIndex, setItemsPerSlide }, ref) => {
    const carouselRef = useRef<any>(null);

    const responsive = {
      superLargeDesktop: {
        breakpoint: { max: 4000, min: 1024 },
        items: 1,
      },
      desktop: {
        breakpoint: { max: 1024, min: 768 },
        items: 1,
      },
      tablet: {
        breakpoint: { max: 768, min: 464 },
        items: 1,
      },
      mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1,
      },
    };

    useEffect(() => {
      const containerWidth = carouselRef.current.containerWidth;
      let itemsPerSlide = 1;
      if (containerWidth >= 1024) {
        itemsPerSlide = 1;
      } else if (containerWidth >= 768) {
        itemsPerSlide = 1;
      } else if (containerWidth >= 464) {
        itemsPerSlide = 1;
      }
      setItemsPerSlide(itemsPerSlide);
    }, [setItemsPerSlide]);

    const handleBeforeChange = (nextSlide: React.SetStateAction<number>) => {
      setCurrentIndex(nextSlide);
    };

    React.useImperativeHandle(ref, () => ({
      previous: () => {
        if (carouselRef.current) {
          carouselRef.current.previous();
        }
      },
      next: () => {
        if (carouselRef.current) {
          carouselRef.current.next();
        }
      },
    }));

    return (
      <div className="relative xl:w-[62%] md:w-[70%]">
        <Carousel
          ref={carouselRef}
          responsive={responsive}
          infinite={false}
          autoPlaySpeed={3000}
          arrows={false}
          beforeChange={(nextSlide) => handleBeforeChange(nextSlide)}
        >
          {cardsData.map((card) => (
            <TestimonialCard
              key={card.id}
              description={card.description}
              client={card.client}
            />
          ))}
        </Carousel>
      </div>
    );
  }
);

TestimonialCarousel.displayName = "TestimonialCarousel";

export default TestimonialCarousel;
