"use client";
import React, { useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import { OPERATION } from "@/utils/image-imports";

type Props = {
  operations: any;
};

const OperationCard = ({ operations }: Props) => {
  const memoizedOperations = useMemo(() => operations, [operations]);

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
      className="grid grid-cols-12 xl:w-full md:w-[100%] md:gap-8 gap-5 example"
    >
      {memoizedOperations.map((data: any, index: any) => (
        <div
          key={index}
          className="col-span-12 md:col-span-6 relative xl:h-72 h-60 rounded-lg overflow-hidden"
        >
          <div className="relative w-full h-[400px] hover:scale-125 transition-all ease-in-out duration-1000">
            <div className="absolute object-scale-down">
              <Image
                src={data.image}
                alt={data.alt}
                layout="fit"
                objectFit="cover"
                objectPosition="center"
                loading="lazy"
                width={750}
                height={300}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="md:h-[230px] xl:h-auto xl:w-auto"
              />
            </div>
          </div>
          <div className="absolute inset-0 xl:w-[70%]  md:w-[80%] pl-6">
            <div className="relative top-1/4 flex flex-col gap-3">
              <h3 className="text-paragraph xl:text-xl md:text-sm text-xl">
                {data.name}
              </h3>
              <p className="text-paragraph/50 xl:text-sm  md:text-xs text-sm  hover:text-white transition-transform duration-300">
                {data.title}
              </p>
              <Link href={data.link}>
                <Image
                  src={`${OPERATION}/arrow-icon.svg`}
                  alt="Arrow icon indicating more information"
                  width={37}
                  height={37}
                  className=""
                  loading="lazy"
                />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OperationCard;
