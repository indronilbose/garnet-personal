import React from "react";
import Image from "next/image";
import { OUR_APPROACH } from "@/utils/image-imports";

type Props = {
  onClick: any;
  disabled: boolean;
};

const CustomLeftArrow = ({ onClick, disabled }: Props) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`absolute right-12 md:right-12 transform -translate-y-1/2 top-1/2 p-2 rounded-full ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      <Image
        width={40}
        height={40}
        src={`${OUR_APPROACH}/left-arrow.svg`}
        alt="Custom left arrow icon"
        loading="lazy"
      />
    </button>
  );
};

export default CustomLeftArrow;
