"use client";
import React, { useEffect } from "react";
import Aos from "aos";
import Image from "next/image";
type props = {
  id: number;
  title: string;
  image: any;
  content: any;
};

const CardForRelated = ({ id, title, image, content }: props) => {
  useEffect(() => {
    Aos.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-out",
      delay: 50,
    });
  }, []);

  return (
    <div className="py-1 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 w-full max-w-sm">
      <div
        data-aos="fade-up"
        data-aos-duration="1000"
        key={id}
        className="w-full flex flex-col py-6 px-4"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl mb-6">
          <Image
            src={image}
            fill
            alt={title}
            className="object-cover transition-transform duration-500 hover:scale-110"
          />
        </div>
        <div className="flex flex-col flex-grow space-y-3">
          <h3 className="text-xl md:text-2xl text-white font-semibold line-clamp-2 leading-tight">
            {title}
          </h3>
          <p className="text-gray-400 text-sm md:text-base line-clamp-3 leading-relaxed">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CardForRelated;
