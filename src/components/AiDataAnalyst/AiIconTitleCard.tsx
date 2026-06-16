import React, { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

type Props = {
  servicesData: any;
};

const AiIconTitleCard = React.memo(({ servicesData }: Props) => {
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
          className={`bg-[#0E1623] w-full md:px-6 md:py-8 px-6 py-8 flex flex-col gap-2 items-start justify-center rounded-xl hover:bg-[#032A64] transition-all duration-700 xl:h-[190px] md:h-[250px] `}
          // style={{ minHeight: "290px" }}
        >
          <Image
            src={item.icon}
            alt={item.alt}
            width={45}
            height={45}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
          <h3
            className={`text-white text-xl w-[80%] ${
              item.title.length < 23 ? "w-[70px]" : ""
            }`}
          >
            {item.title}
          </h3>
          <p className="text-paragraph/60 w-full text-base font-extralight hover:text-white transition-all duration-300">
            {item.text}
          </p>
        </div>
      ))}
    </>
  );
});

AiIconTitleCard.displayName = "AiIconTitleCard";

export default AiIconTitleCard;
