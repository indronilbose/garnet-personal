import React from "react";
import Image from "next/image";
import { OUR_APPROACH } from "@/utils/image-imports";


type Props = {
  onClick: any;
  disabled: boolean;
};

const CustomRightArrow = ({ onClick, disabled }: Props) => {
  return (
    <button
      onClick={onClick}
      title="Next slide"
      className={`absolute md:right-0 right-0 transform -translate-y-1/2 top-1/2 p-2 rounded-full ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      <Image
        width={40}
        height={40}
        src={`${OUR_APPROACH}/right-arrow.svg`}
        alt="Custom right arrow icon"
        loading="lazy"
      />
    </button>
  );
};

export default CustomRightArrow;
