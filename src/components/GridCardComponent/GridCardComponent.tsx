"use client";
import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {
  cardData: any;
  heading: string;
  description: string;
};

const GridCardComponent = React.memo(
  ({ cardData, heading, description }: Props) => {
    return (
      <div className="max-w-screen-2xl mt-20 xl:max-w-screen-xl lg:max-w-screen-lg w-full xl:flex xl:items-center xl:justify-center">
        <Container>
          <SectionHeading
            heading={heading}
            desc={description}
            centerText={true}
          />
          <div className="w-full grid grid-cols-1 md:grid-cols-2 md:gap-6 gap-4 xl:flex xl:flex-wrap xl:items-center xl:justify-center overflow-y-hidden py-4">
            {cardData.map((data: any, index: number) => (
              <div
                key={index}
                className="w-full flex flex-col items-center justify-center gap-4 p-6 border border-form-border-color rounded-lg xl:w-[380px] h-[200px] transition duration-300 ease-in-out hover:border-form-border-color hover:shadow-md hover:shadow-blue-500/50 hover:border-2"
              >
                <Image
                  src={data.icon}
                  alt={data.alt}
                  width={40}
                  height={40}
                  sizes="(max-width: 768px) 64px, (max-width: 1200px) 80px, 120px"
                  loading="lazy"
                />
                <h3 className="text-white text-2xl hover:text-white hover:transition-all hover:duration-150">
                  {data.heading}
                </h3>
                <p className="text-paragraph/60 w-[80%] text-lg font-light text-center hover:text-white hover:transition-all hover:duration-150">
                  {data.title}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    );
  }
);

GridCardComponent.displayName = "GridCardComponent";

export default GridCardComponent;
