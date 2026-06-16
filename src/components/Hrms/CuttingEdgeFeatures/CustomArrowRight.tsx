import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const CustomArrowRight = ({ onClick }: { onClick?: () => void }) => {
  return (
    <button
      onClick={onClick}
      className="absolute right-0 transform -translate-y-1/2 top-[40%] z-30"
    >
      <IoIosArrowForward size={40} color="white" />
    </button>
  );
};

export default CustomArrowRight;
