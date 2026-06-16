"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

type Props = { data: any };

const MobileCard = ({ data }: Props) => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  const dataLength = data.length;

  return (
    <>
      <div
        data-aos="zoom-in-up"
        data-aos-duration="1000"
        key={data.id}
        className={`bg-[#0E1623] w-full md:px-6 md:py-8 px-6 py-8 flex flex-col gap-4 items-start justify-start rounded-xl hover:bg-[#032A64] transition-all duration-700 h-[320px] ${
          data.id === dataLength
            ? "h-[270px] md:h-[290px] items-center justify-center pt-0 text-center md:gap-0 bg-[#0E1623]/40"
            : ""
        }`}
      >
        <Image
          src={data.icon}
          alt={data.alt}
          width={50}
          height={50}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
        />
        <h3
          className={`text-white text-xl w-[80%] ${
            data.title.length < 23 ? "w-[70px]" : ""
          }`}
        >
          {data.title}
        </h3>
        <p className="text-paragraph/60 w-full text-base font-extralight hover:text-white transition-all duration-300">
          {data.text}
        </p>
        {data.id === dataLength && (
          <Link href="/">
            <button className="bg-[#134CB3] p-3 uppercase w-[161px] h-[52px] font-medium rounded-xl text-white">
              {data.title}
            </button>
          </Link>
        )}
      </div>
    </>
  );
};

export default MobileCard;
