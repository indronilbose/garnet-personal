"use client";
import React, { useEffect } from "react";

type Props = {
  heading: any;
};

const CaseStudiesHeading = ({ heading }: Props) => {
  return (
    <div>
      <h2 className="w-full text-xl md:text-3xl text-white md:w-[60%] font-medium tracking-wide">
        {heading.title}
      </h2>
      <p className="text-paragraph/60 pt-2 hover:text-white hover:transition-all hover:duration-150">
        {heading.content}
      </p>
    </div>
  );
};

export default CaseStudiesHeading;
