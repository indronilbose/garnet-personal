"use client";
import React, { useEffect, useMemo } from "react";
import CountUpComponent from "../CountUpComponent/CountUpComponent";

type Props = {};

const data = [
  {
    id: 1,
    title: "ERP & Tech Projects Delivered",
    endValue: 300,
    sign: "+",
  },
  {
    id: 2,
    title: "End-to-End Implementations",
    endValue: 100,
    sign: "+",
  },
  {
    id: 3,
    title: "Years of Proven Expertise",
    endValue: 7,
    sign: "+",
  },
  {
    id: 4,
    title: "Domain Experts in ERP & Manufacturing",
    endValue: 25,
    sign: "+",
  },
  {
    id: 5,
    title: "Trusted Clients Across India, UAE, USA & UK",
    endValue: 100,
    sign: "+",
  },
];

import bgimage1 from "../../../public/erp-manufacturing/servicesectionbgimage.png";

const ErpAchivement = (props: Props) => {


  const memoizedData = useMemo(() => data, []);

  return (
    <CountUpComponent
      countUpData={memoizedData}
      title="Credibility & Compliances"
      para={undefined}
      className="xl:grid-cols-5"
      extraLine="(ISO 9001, ISO 27001 & CMMI Level 3 Certified | Awarded at Maharashtra Startup Week & Internet 2.0 Dubai)"
      backgroundImage={bgimage1.src}
    />

  );
};

export default ErpAchivement;
