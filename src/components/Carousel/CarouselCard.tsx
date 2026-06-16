import Image from "next/image";
import React from "react";

type Props = {
  title: string;
  description: string;
  icon: any;
  alt: string;
};

const CarouselCard = ({ title, description, icon, alt }: Props) => {
  return (
    <div className="bg-carouselCard bg-opacity-35 text-white pt-10 pb-6 px-8 rounded-lg flex flex-col item start justify-start gap-4 md:ml-4 md:h-[350px] h-[370px] mt-6">
      <Image
        src={icon}
        alt={alt ?? "Carousal card image not found"}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        loading="lazy"
        height={50}
        width={50}
      />
      <h3 className="text-xl font-medium md:w-[70%]">{title}</h3>
      <p className="md:w-[100%] text-paragraph/60 text-md font-extralight hover:text-white transition-all duration-300">
        {description}
      </p>
    </div>
  );
};

export default CarouselCard;
