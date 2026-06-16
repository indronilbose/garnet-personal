import Image from "next/image";
import React from "react";
import { OUR_APPROACH } from "@/utils/image-imports";

type Props = {
  client: string;
  description: string;
};

const TestimonialCard = ({ client, description }: Props) => {
  return (
    <div className="text-[#141A22] pt-10 md:pb-6 md:px-8 rounded-lg flex flex-col item-start justify-start gap-4 xl:ml-36 md:ml-20 xl:h-[350px] h-auto xl:w-[78%] md:w-[90%] md:mt-6 w-full">
      <Image
        src={`${OUR_APPROACH}/quote.svg`}
        alt="Assimilate Testimonial image not found"
        width={45}
        height={45}
        sizes="(max-width: 768px) 64px, (max-width: 1200px) 80px, 120px"
        loading="lazy"
      />
      <p className="md:w-full text-[#4c5666] text-lg font-normal italic tracking-wider">
        {description}
      </p>
      <span className="text-xl font-medium text-[#141A22]">{client}</span>
    </div>
  );
};

export default TestimonialCard;
