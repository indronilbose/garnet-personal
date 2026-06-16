import Image, { StaticImageData } from "next/image";
import React from "react";

type Props = {
  servicesData: {
    id: number;
    icon: string | StaticImageData;
    title: string;
    alt: string;
    text: string;
    link?: string;
  }[];
  heading: { title: string; content?: string };
};

const AIPartnerAndSolutionCard = ({ servicesData, heading }: Props) => {
  return (
    <div className="w-full">
      <div className="text-center mb-10">
        <h2 className="text-white text-3xl font-semibold">{heading.title}</h2>
        {heading.content && (
          <h2 className="text-white text-3xl font-semibold">
            {heading.content}
          </h2>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
        {servicesData.map((item) => (
          <div
            key={item.id}
            className="bg-[#0d1829] border border-white/10 rounded-xl p-6 
            h-[340px] flex flex-col justify-between hover:border-white/20 
            hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={40}
                  height={40}
                  className="w-10 h-10 opacity-90"
                />
              </div>
            </div>

            <h3 className="text-white text-lg font-semibold mt-4">
              {item.title}
            </h3>

            <p className="text-white/60 text-sm mt-2 leading-6">
              {item.text}
            </p>

            <div className="flex justify-start mt-3">
              <div className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center">
                <span className="text-white text-xs">➔</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIPartnerAndSolutionCard;
