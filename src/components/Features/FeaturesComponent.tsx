"use client";
import Image from "next/image";
import React from "react";
import Container from "../Container/Container";
import { HRMS } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {
  heading: any;
  featuresData: any;
};

const FeaturesComponent = ({ featuresData, heading }: Props) => {
  return (
    <section className="mt-20">
      <div className="relative flex items-start justify-start overflow-hidden md:min-h-[600px] min-h-[365px] md:w-full md:pb-10">
        <div className="absolute inset-0 md:object-cover md:w-full w-full h-full">
          <Image
            src={`${HRMS}/key-features.webp`}
            alt="Key Features Background Image"
            loading="lazy"
            layout="fill"
            objectFit="cover"
            objectPosition="center"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <Container className="relative my-8">
          <SectionHeading
            heading={heading.title}
            desc={heading.description}
            centerText={false}
          />
          <div className="relative grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-y-14 md:gap-x-2 md:item-start md:justify-start md:mt-6">
            {featuresData.map((data: any, index: any) => (
              <div
                key={index}
                className="flex items-center justify-start gap-6 md:py-0 py-2"
              >
                <div className="p-4 border-4 border-[#134CB3] rounded-full md:min-w-[70px] min-w-[60px]">
                  <Image
                    src={data.icon}
                    className="size-5 md:size-8 xl:size-8 lg:size:8"
                    alt={data.alt}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    width="32"
                    height="32"
                  />
                </div>
                <p className="text-paragraph font-extralight">{data.title}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
};

export default FeaturesComponent;
