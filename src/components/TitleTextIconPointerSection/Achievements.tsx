"use client";
import React from "react";
import Container from "../Container/Container";

const Achievements = () => {
  const stats = [
    { value: "10+", label: "Years of Excellence" },
    { value: "500+", label: "Projects Delivered" },
    { value: "05+", label: "Global Presence in 5+ Regions" },
  ];

  return (
    <section className="relative overflow-hidden bg-white pt-4 pb-12 md:pb-24">
      <Container className="max-w-[1728px] px-3 md:px-6 xl:px-0">
        <div
          className={[
            "relative z-10 mx-auto flex w-full max-w-[1936px] flex-col md:flex-row items-center justify-between gap-8 md:gap-10 rounded-2xl md:rounded-none p-6 md:p-10",
            "bg-[linear-gradient(92.54deg,#E6EFF8_-7.66%,#F7FAFD_10.78%,#FFFFFF_44.38%,#F6F9FD_95.48%,#E6EFF8_139.8%)]",
            "border-none",
          ].join(" ")}
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-1 flex-col md:flex-row items-center justify-center w-full">
              <div className="flex flex-col items-center">
                <span className="[font-family:Satoshi_Variable,Poppins,sans-serif] text-3xl md:text-5xl font-medium text-[#141A22]">
                  {stat.value}
                </span>
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-sm bg-[#4b5dff]" />
                  <span className="text-xs md:text-sm font-medium text-[#3b4655]">
                    {stat.label}
                  </span>
                </div>
              </div>
              {idx < stats.length - 1 && (
                <>
                  <div className="hidden md:block ml-[40px] lg:ml-[100px] h-24 w-px bg-[#3c4654]/10" />
                  <div className="block md:hidden w-full h-px bg-[#3c4654]/10 my-6" />
                </>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Achievements;
