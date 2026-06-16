import Image from "next/image";
import React from "react";

type Props = {
  data: any[];
  onItemClick: (id: number) => void;
};

const AiIntelligenceDetailsSection = ({ data, onItemClick }: Props) => {
  return (
    <div className="text-white w-full xl:w-[550px] lg:w-[450px] intelligence-scroll">
      {data.map((item: any, index: number) => (
        <div
          key={index}
          className="flex gap-5 my-8 items-start cursor-pointer group"
          onClick={() => onItemClick(item.id)}
        >
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
              <Image
                src={item.image}
                alt={item.title}
                className="object-contain w-5 h-5"
                width="20"
                height="20"
                loading="lazy"
              />
            </div>
          </div>
          <div className="flex flex-col w-full">
            <div className="text-xl text-white font-bold transition-all duration-300 mb-2">
              {item.title}
            </div>
            <div className="text-base text-white/60 leading-relaxed hover:text-white/80 transition-all duration-300">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AiIntelligenceDetailsSection;
