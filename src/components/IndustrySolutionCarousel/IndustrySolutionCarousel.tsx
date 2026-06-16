"use client";

import Container from "@/components/Container/Container";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface SlideData {
  rightTitle: string;
  rightDescription: string;
  icon: string;
}

interface IndustrySolutionCarouselProps {
  slides: SlideData[];
  leftCategory: string;
  leftTitle: string;
  buttonTitle?: string;
}

export default function IndustrySolutionCarousel({
  slides,
  leftCategory,
  leftTitle,
  buttonTitle = "Request A Demo",
}: IndustrySolutionCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <Container withGrid pt pb noPadding className="bg-white">
      <div
        className="flex flex-col lg:flex-row"
        style={{ minHeight: "clamp(550px, 75vh, 600px)" }}
      >
        {/* Left Side - Static content */}
        <div className="lg:w-1/2 flex flex-col justify-between p-8 md:p-12 xl:p-16 relative overflow-hidden min-w-0">
          <div className="absolute inset-0 z-0">
            <Image
              src="/Unifield/carousel-bg.jpg"
              alt="Background Decoration"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="relative z-10 flex flex-col gap-8 lg:gap-12 h-full">
            <div className="w-6 h-6">
              <Image
                src="/Unifield/g-icon.svg"
                alt="G Logo"
                width={24}
                height={24}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-col gap-4 mt-auto">
              <p className="text-white text-[16px] lg:text-[20px] font-medium leading-[1] tracking-tighter capitalize align-middle">
                {leftCategory}
              </p>
              <h2 className="text-white text-[32px] lg:text-[40px] font-medium leading-[1] tracking-tighter capitalize align-middle mb-8 max-w-[520px]">
                {leftTitle}
              </h2>

              <Link href="/request-demo">
                <Button 
                  variant="outline"
                  className="bg-white text-black h-[39px] px-[20px] py-[10px] flex items-center gap-[10px] text-[16px] font-normal w-fit hover:bg-gray-100 transition-all border border-[#E5E5E5] rounded-[6px] tracking-[-0.05em] leading-none capitalize align-middle"
                >
                  {buttonTitle}
                  <div className="flex items-center justify-center">
                    <Image 
                      src="/home/add.svg" 
                      alt="Add" 
                      width={20} 
                      height={20} 
                      style={{ filter: 'brightness(0) saturate(100%) invert(20%) sepia(85%) saturate(7465%) hue-rotate(354deg) brightness(93%) contrast(106%)' }}
                    />
                  </div>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side - Carousel */}
        <div className="lg:w-1/2 p-8 md:p-12 xl:p-16 flex flex-col relative min-w-0" >
          <Carousel
            setApi={setApi} opts={{
              loop: true,
            }}
            className="w-full h-full flex flex-col">
            <div className="flex items-center justify-between mb-8 lg:mb-12">
              <div />
              <div className="flex items-center gap-2">
                <button
                  onClick={() => api?.scrollPrev()}
                  className={cn(
                    "w-9 h-9 md:w-8 md:h-8 rounded-lg border-[2.5px] border-gray-900 flex items-center justify-center transition-all hover:bg-gray-50 active:scale-90",
                    !api?.canScrollPrev() && "opacity-30 cursor-not-allowed"
                  )}
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-gray-900" />
                </button>
                <button
                  onClick={() => api?.scrollNext()}
                  className={cn(
                    "w-9 h-9 md:w-8 md:h-8 rounded-lg border-[2.5px] border-gray-900 flex items-center justify-center transition-all hover:bg-gray-50 active:scale-90",
                    !api?.canScrollNext() && "opacity-30 cursor-not-allowed"
                  )}
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-900" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden">
              <CarouselContent>
                {slides.map((slide, index) => (
                  <CarouselItem key={index}>
                    <div className="flex flex-col pt-2 lg:pt-4">
                      <div className="mb-4 relative inline-block w-fit">
                        <div
                          className="absolute -inset-4 md:-inset-6 opacity-30 z-0 pointer-events-none" />
                        <Image
                          src={slide.icon}
                          alt={slide.rightTitle}
                          width={96}
                          height={96}
                          className="w-20 h-20 md:w-24 md:h-24 object-contain relative z-10"
                        />
                      </div>

                      <h3 className="text-gray-900 text-[28px] md:text-[40px] font-medium leading-[1] tracking-tighter capitalize align-middle mb-6 max-w-[500px] pl-2 md:pl-4">
                        {slide.rightTitle}
                      </h3>

                      <p className="text-gray-600 text-[16px] font-normal leading-[26px] tracking-tighter capitalize align-middle max-w-[450px] pl-2 md:pl-4">
                        {slide.rightDescription}
                      </p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </div>

            <div className="mt-8 lg:mt-auto pt-8 flex items-center gap-2 pl-2 md:pl-4">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => api?.scrollTo(i)}
                  className={cn(
                    "h-[6px] w-8 transition-all duration-300 rounded-sm",
                    current >= i
                      ? "bg-[#ED1B24]"
                      : "bg-gray-200 hover:bg-gray-300"
                  )}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

          </Carousel>
        </div>
      </div>
    </Container>
  );
}
