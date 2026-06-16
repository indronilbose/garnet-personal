import React from "react";

type Props = {
  buttonText: string;
  onClick?: () => void;
  className?: string;
  spanMargin?: string;
};

const ApplyNowButton = ({
  buttonText,
  onClick,
  className = "",
  spanMargin = "",
}: Props) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`overflow-hidden relative min-w-[161px] min-h-[52px] p-3 bg-white text-btn-primary border-none rounded-md text-lg font-semibold cursor-pointer z-10 group hover:text-white uppercase ${className}`}
    >
      {buttonText}
      <span className="absolute w-full h-full top-0 left-0 bg-progressBar rotate-0 transform scale-x-0 group-hover:scale-x-100 transition-transform group-hover:duration-500 duration-1000 origin-left"></span>
      <span className="absolute w-full h-full top-0 left-0 bg-complex-gradient rotate-0 transform scale-x-0 group-hover:scale-x-100 transition-transform group-hover:duration-700 duration-700 origin-left"></span>
      <span className="absolute w-full h-full top-0 left-0 bg-future-gradient rotate-0 transform scale-x-0 group-hover:scale-x-100 transition-transform group-hover:duration-1000 duration-500 origin-left"></span>
      <span
        className={`group-hover:opacity-100 group-hover:duration-1000 duration-100 opacity-0 absolute text-lg ${spanMargin} z-10 text-center place-content-center inset-0 flex items-center justify-center`}
      >
        {buttonText}
      </span>
    </button>
  );
};

export default ApplyNowButton;
