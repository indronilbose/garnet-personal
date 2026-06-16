"use client";
import React from "react";
import CountUpComponent from "../CountUpComponent/CountUpComponent";

type Props = {};

const prodData = [
  {
    id: 1,
    title: "Products Completed",
    endValue: 300,
    sign: "+",
  },
  {
    id: 2,
    title: "End-to-End  Delivery",
    endValue: 100,
    sign: "+",
  },
  {
    id: 3,
    title: "Domain Experts",
    endValue: 25,
    sign: "+",
  },
  {
    id: 4,
    title: "Yrs of Solution Delivery",
    endValue: 6,
    sign: "+",
  },
  {
    id: 5,
    title: "Happy Clients",
    endValue: 100,
    sign: "K",
  },
];

const RealWorldChallenges = (props: Props) => {
  return (
    <>
      <CountUpComponent
        countUpData={prodData}
        title="Garnet has revolutionized identity security, solving real-world challenges for modern enterprises."
        para={undefined}
        className="xl:grid-cols-5"
      />
    </>
  );
};

export default RealWorldChallenges;
