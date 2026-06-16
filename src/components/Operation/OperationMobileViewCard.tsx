"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { OPERATION } from "@/utils/image-imports";

type Props = {
  cardData: any;
};

const OperationMobileViewCard = ({ cardData }: Props) => {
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
      data-aos="zoom-in-up"
      data-aos-duration="1000"
      className="relative h-72 rounded-lg shadow-lg overflow-hidden"
    >
      <div className="relative w-full h-[400px] transition-transform duration-1000 hover:scale-125">
        <div className="absolute inset-0">
          <Image
            src={cardData.image}
            alt={cardData.alt}
            layout="fill"
            objectFit="cover"
            objectPosition="center"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </div>
      <div className="absolute inset-0 pl-6 md:w-[65%]">
        <div className="relative top-1/4">
          <h3 className="text-xl text-paragraph mb-2">{cardData.name}</h3>
          <p className="text-sm text-paragraph/50 transition-colors duration-300 hover:text-white">
            {cardData.title}
          </p>
          <Link href={cardData.link}>
            <Image
              src={`${OPERATION}/arrow-icon.svg`}
              alt={cardData.title}
              className="my-4  h-[37px]"
              width={37}
              height={37}
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OperationMobileViewCard;
