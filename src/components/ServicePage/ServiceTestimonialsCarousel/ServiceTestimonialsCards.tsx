import Image from "next/image";
import React from "react";

type Props = {
  image: any;
  btnText: any;
  alt:any
};

const ServiceTestimonialsCards = ({ image, btnText, alt }: Props) => {
  return (
    <div className="relative rounded-lg flex flex-col item-start justify-start gap-4 md:mr-10 md:h-[440px] md:w-[360px] h-[400px]">
      <Image 
      src={image} 
      alt={alt} 
      className="absolute w-full object-cover"
      width="354"
      height="427"
      />
      <div className="absolute bottom-4 px-6 flex flex-col items-start justify-start gap-3 pb-2">
        <button className="bg-white font-bold px-4 py-3 border-0 rounded-lg text-blue-800 w-[230px] h-[50px]">
          {btnText}
        </button>
      </div>
    </div>
  );
};

export default ServiceTestimonialsCards;
