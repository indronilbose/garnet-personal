"use client";
import React from "react";
import CountUpComponent from "../CountUpComponent/CountUpComponent";

type Props = {};

const staffData = [
  {
    id: 1,
    title: "Resources Deployed",
    endValue: 1100,
    sign: "",
  },
  {
    id: 2,
    title: "Faster Onboarding",
    endValue: 90,
    sign: "%",
  },
  {
    id: 3,
    title: "Cost Savings on Hiring",
    endValue: 70,
    sign: "%",
  },
  {
    id: 4,
    title: "Client Satisfaction",
    endValue: 100,
    sign: "%",
  },
];

const StaffAugImpact = (props: Props) => {
  return (
    <>
      <CountUpComponent
        countUpData={staffData}
        title="See The Tangible Impact Our Staff Augmentation Services Can Make"
        para={undefined}
        className="xl:grid-cols-4"
      />
    </>
  );
};

export default StaffAugImpact;
