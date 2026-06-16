import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";

type Props = {
  servicesData: any;
};

const IconTitleTextCard = ({ servicesData }: Props) => {
  const dataLength = servicesData.length;

  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <>
      {servicesData.map((item: any) => (
        <div
          data-aos="flip-right"
          data-aos-duration="1000"
          key={item.id}
          className={`bg-white/5 w-full px-6 py-8 flex flex-col gap-4 rounded-xl transition-all duration-700 ${
            item.id === dataLength
              ? "h-[270px] md:h-[290px] items-center justify-center pt-0 text-center md:gap-0 bg-[#0E1623]/40"
              : "hover:bg-[#032A64] h-[290px] md:px-6 md:py-8"
          }`}
        >
          {item.icon && (
            <Image
              src={item.icon}
              alt={item.alt || 'Service Icon'}
              width={50}
              height={50}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              loading="lazy"
            />
          )}
          <h3
            className={`text-white text-xl w-[80%]${
              item.title.length < 23 ? "w-[70px]" : ""
            }`}
          >
            {item.id === dataLength ? "" : item.title}
          </h3>
          <p className="text-paragraph/60 w-full text-base font-extralight hover:text-white transition-all duration-300">
            {item.text}
          </p>
          {item.id === dataLength && (
            <Link href="/services">
              <button className="bg-white p-3 uppercase w-[161px] h-[52px] font-medium rounded-xl text-[#134CB3] hover:bg-[#134CB3] hover:text-white transition-all duration-300">
                {item.title}
              </button>
            </Link>
          )}
        </div>
      ))}
    </>
  );
};

export default IconTitleTextCard;
