"use client"
import CountUpComponent from "@/components/CountUpComponent/CountUpComponent";
import React from "react";

type Props = {};

const staffData = [
    {
      id: 1,
      title: "Of Businesses are engaged in digital initiatives",
      endValue: 91,
      sign: "%"
    },
    {
      id: 2,
      title: "Of Companies have adopted digital-first strategies",
      endValue: 89,
      sign: "%"
    },
    {
      id: 3,
      title: "Of Enterprises will implement industry cloud platforms by 2027",
      endValue: 50,
      sign: "%"
    },
    {
      id: 4,
      title: "Of SMEs believe digital transformation is crucial",
      endValue: 92,
      sign: "%"
    },
  ];

const DigitalTransformationCount= (props: Props) => {
  return (
    <>
      <CountUpComponent
        countUpData={staffData}
        title="Adapt. Evolve. Thrive Empower Your Business For The Future"
        para="Unlock growth with strategic digital transformation. Embrace agility and customer-centricity in a rapidly evolving market" className="xl:grid-cols-4"      />
    </>
  );
};

export default DigitalTransformationCount;
