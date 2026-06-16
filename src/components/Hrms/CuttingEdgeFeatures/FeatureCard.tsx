"use client";
import React from "react";
import Image from "next/image";

type Props = {
  image: any;
  title: string;
  key: number;
  alt:string
};

const FeatureCard = ({ image, title, alt }: Props) => {

  return (
    <div className="overflow-hidden rounded-lg shadow-lg w-[230px] md:w-[240px] lg:w-[280px] xl:w-[300px] md:px-6 lg:px-7 px-10">
      <Image
        src={image}
        alt={alt}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        loading="lazy"
        width={290}
        height={190}
      />
      <p className="bg-card-gradient py-2 text-center tracking-wide text-white xl:text-lg lg:text-lg md:text-sm text-xs h-[70px] place-content-center md:px-3">
        {title}
      </p>
    </div>
  );
};

export default FeatureCard;
