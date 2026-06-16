import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  withGrid?: boolean;
  noPadding?: boolean;
  pt?: boolean;
  pb?: boolean;
};


const Container = ({ children, className, withGrid, noPadding, pt, pb }: Props) => {
  if (withGrid) {
    return (
      <div
        className={`w-full grid grid-cols-1 md:grid-cols-12 relative ${pt ? "pt-12 md:pt-16" : ""} ${pb ? "pb-12 md:pb-28" : ""} ${className || ""}`}
      >
        {/* Inner content spans 1 col on mobile, 10 columns on tablet/desktop, centered by margins */}
        <div className={`col-span-1 md:col-start-2 md:col-span-10 relative z-0 ${noPadding ? "" : "px-4 md:px-5"}`}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full max-w-[1280px] px-5 md:px-10 mx-auto ${className || ""}`}>
      {children}
    </div>
  );
};

export default Container;