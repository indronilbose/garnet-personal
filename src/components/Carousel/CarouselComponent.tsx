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
import CarouselCard from "./CarouselCard";
import AOS from "aos";
import "aos/dist/aos.css";

type Props = {};

interface CardData {
  title: string;
  description: string;
  icon: any;
  alt: string;
}

interface CarouselComponentProps {
  ref?: ForwardedRef<any>;
  cardsData: CardData[];
  setCurrentIndex: any;
  setItemsPerSlide: any;
}

const CarouselComponent = forwardRef<any, CarouselComponentProps>(
  ({ cardsData, setCurrentIndex, setItemsPerSlide }, ref) => {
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
        itemsPerSlide = 2;
      } else if (containerWidth >= 768) {
        itemsPerSlide = 1;
      } else if (containerWidth >= 464) {
        itemsPerSlide = 1;
      }
      setItemsPerSlide(itemsPerSlide);
    }, [setItemsPerSlide]);

    useEffect(() => {
      setIsPrevDisabled(currentIndex === 0);
      setIsNextDisabled(currentIndex >= cardsData.length - 1);
    }, [currentIndex, cardsData]);

    const handleBeforeChange = (nextSlide: React.SetStateAction<number>) => {
      setCurrentIndex(nextSlide);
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

    useEffect(() => {
      AOS.init({
        offset: 200,
        duration: 300,
        easing: "ease-in-sine",
        delay: 50,
      });
    }, []);

    return (
      <div
        data-aos="zoom-in"
        data-aos-duration="1000"
        className="relative xl:w-[70%] md:w-[60%] rounded-lg"
      >
        <Carousel
          ref={carouselRef}
          responsive={responsive}
          infinite={false}
          autoPlaySpeed={3000}
          arrows={false}
          beforeChange={(nextSlide) => handleBeforeChange(nextSlide)}
        >
          {cardsData.map((card, index) => (
            <CarouselCard
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
              alt={card.alt}
            />
          ))}
        </Carousel>
      </div>
    );
  }
);

CarouselComponent.displayName = "CarouselComponent";

export default CarouselComponent;
