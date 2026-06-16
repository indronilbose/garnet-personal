"use client";
import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import { IoLocationSharp } from "react-icons/io5";
import Link from "next/link";
import { CAREER } from "@/utils/image-imports";

type Props = {
  heading: string;
  description: string;
  data: any;
};

const CareerGridCardComponent = ({ data, heading, description }: Props) => {
  return (
    <div className="max-w-screen-2xl xl:max-w-screen-xl lg:max-w-screen-lg mt-20">
      <div className="w-full xl:flex xl:items-center xl:justify-center">
        <Container className="xl:w-full">
          <div className="xl:flex xl:flex-col xl:items-center xl:justify-center xl:pb-4 pb-3 w-full flex flex-col items-center justify-center gap-2">
            <h3 className="text-white text-2xl xl:text-3xl w-full text-center">
              {heading}
            </h3>
            <p className="text-paragraph/60 text-md font-light xl:w-[50%] md:w-[60%] w-full text-center">
              {description}
            </p>
          </div>
          <div className="w-full relative grid grid-cols-1 md:grid-cols-2 md:gap-6 gap-4 xl:flex xl:flex-wrap xl:items-center xl:justify-center">
            {data.length > 0 ? (
              data.map((item: any, index: number) => (
                <div
                  key={index}
                  className="w-full relative justify-center flex flex-col gap-1 gap-y-4 p-6 border border-form-border-color rounded-lg xl:w-[380px] xl:h-[186px] h-[200px] transition duration-300 ease-in-out hover:border-form-border-color hover:shadow-md hover:shadow-blue-500/50 hover:border-2"
                >
                  <p className="text-paragraph text-lg xl:font-extralight w-full font-thin hover:text-white hover:transition-all hover:duration-150 tracking-wider">
                    {item.attributes.title}
                  </p>
                  <div className="flex items-start justify-start gap-1 md:flex md:items-start md:justify-start md:gap-1">
                    <span className="text-gray-500 hover:text-white transition-all duration-300">
                      <IoLocationSharp size={24} />
                    </span>
                    <span className="tracking-wide text-paragraph/60 md:w-[60%] hover:text-white text-sm transition-all duration-300">
                      {item.attributes.location}
                    </span>
                  </div>
                  <Link href={`/company/career/details/${item.attributes.slug}`}>
                    <div className="flex items-start justify-start md:flex md:items-start md:justify-start gap-2">
                      <span className="text-sm tracking-wide text-white hover:text-white transition-all duration-300 underline">
                        See Details
                      </span>
                      <span className="text-gray-500 hover:text-white transition-all duration-300">
                        <Image src={`${CAREER}/arrow-left.svg`} width={24} height={24} alt="Arrow Icon" />
                      </span>
                    </div>
                  </Link>
                  <div className="absolute top-0 right-0">
                    <div className="w-[90px] h-[29px] text-sm text-white text-center rounded-tr-md rounded-bl-md bg-new-background">
                      <p className="pt-1">New</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center gap-8 p-4">
                <h3 className="text-3xl text-white">0 Openings Found</h3>
                <Image
                  src={`${CAREER}/search.png`}
                  alt="Assimilate Job Search Image Not Found"
                  width={40}
                  height={40}
                // className="w-[40%]"
                />
                <p className="text-paragraph/60 tracking-wide hover:text-white transition-all duration-300">
                  &nbsp;Sorry, there are currently no job openings available.
                  Please check back later.
                </p>
              </div>
            )}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default CareerGridCardComponent;
