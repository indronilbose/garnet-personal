import Image from "next/image";
import React from "react";

type Props = {
  data: any[];
  onItemClick: (id: number) => void;
};

const IntelligenceListSection = ({ data, onItemClick }: Props) => {
  return (
    <div className="text-white rounded-xl bg-intelligence-bg p-3 w-full xl:w-[550px] lg:w-[450px] intelligence-scroll">
      {data.map((item: any, index: number) => (
        <div
          key={index}
          className="flex gap-5 my-5 md:flex"
          onClick={() => onItemClick(item.id)}
        >
          <div>
            <Image
              src={item.image}
              alt={item.title}
              className="object-cover w-[120px] h-[60px] md:w-[200px] md:h-[100px] lg:w-[220px] lg:h-[100px] rounded hover:scale-110 transition-all duration-300"
              width="147"
              height="100"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col w-full justify-center">
            <h3 className="text-sm text-paragraph/80 font-semibold hover:text-white cursor-pointer transition-all duration-300">
              {item.title}
            </h3>
            <div className="text-sm text-paragraph/60 xl:my-1 hover:text-white cursor-pointer transition-all duration-300">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default IntelligenceListSection;
