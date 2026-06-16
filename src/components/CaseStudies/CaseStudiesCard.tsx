import React from "react";
import "react-multi-carousel/lib/styles.css";
import Image from "next/image";

type Props = {
  cardData: any;
};

const CaseStudiesCard = ({ cardData }: Props) => {
  return (
    <div className="md:mt-6 mt-4 xl:flex xl:justify-between md:grid md:grid-cols-2 md:items-center md:justify-center  md:gap-3 lg:gap-3">
      {cardData.map((card: any) => (
        <div
          key={card.id}
          className="xl:w-[380px] md:w-full w-full xl:hover:-translate-y-6 ease-in-out xl:hover:transition-all xl:duration-700 py-4 shadow hover:shadow-inner"
        >
          <Image
            src={card.image}
            alt={card.alt}
            className="object-cover rounded-t-lg md:h-[300px] md:w-full"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
            width={1200} 
            height={300}
          />

          <div className="px-3 bg-background-card md:h-[180px] md:w-full hover:bg-card-hover xl:py-3 md:py-3 lg:py-3 py-4">
            <div className="xl:h-[130px] overflow-hidden">
              <p className="md:text-2xl text-2xl text-paragraph/95 font-normal">
                {card.title}
              </p>
              <p className="text-paragraph/60 hover:text-white md:text-sm xl:text-xs text-sm mt-2 tracking-wider xl:leading-loose hover:cursor-pointer">
                {card.content}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CaseStudiesCard;
