"use client";
import React, {
  ForwardedRef,
  forwardRef,
  useEffect,
  useRef,
  useState,
} from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ServiceTestimonialsCards from "./ServiceTestimonialsCards";

type Props = {};

interface CardData {
  image: any;
  btnText: any;
  alt: any;
}

interface CarouselComponentProps {
  ref?: ForwardedRef<any>;
  cardsData: CardData[];
}

const ServiceTestimonialsCarousel = forwardRef<any, CarouselComponentProps>(
  ({ cardsData }, ref) => {
    const carouselRef = useRef<any>(null);

    const [currentIndex, setCurrentIndexState] = useState(0);
    const [isPrevDisabled, setIsPrevDisabled] = useState(true);
    const [isNextDisabled, setIsNextDisabled] = useState(false);

    const responsive = {
      superLargeDesktop: {
        breakpoint: { max: 4000, min: 1024 },
        items: 2,
      },
      desktop: {
        breakpoint: { max: 1024, min: 768 },
        items: 2,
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
        itemsPerSlide = 2;
      } else if (containerWidth >= 768) {
        itemsPerSlide = 1;
      } else if (containerWidth >= 464) {
        itemsPerSlide = 1;
      }
    }, []);

    useEffect(() => {
      setIsPrevDisabled(currentIndex === 0);
      setIsNextDisabled(currentIndex >= cardsData.length - 1);
    }, [currentIndex, cardsData]);

    const handleBeforeChange = (nextSlide: React.SetStateAction<number>) => {
      setCurrentIndexState(nextSlide);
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
      <Carousel
        ref={carouselRef}
        responsive={responsive}
        infinite={false}
        autoPlaySpeed={3000}
        arrows={true}
        beforeChange={(nextSlide) => handleBeforeChange(nextSlide)}
      >
        {cardsData.map((card, index) => (
          <ServiceTestimonialsCards
            key={index}
            image={card.image}
            btnText={card.btnText}
            alt={card.alt}
          />
        ))}
      </Carousel>
    );
  }
);

ServiceTestimonialsCarousel.displayName = "ServiceTestimonialsCarousel";

export default ServiceTestimonialsCarousel;
