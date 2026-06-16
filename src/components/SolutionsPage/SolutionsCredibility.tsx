"use client";
import React, { useMemo } from "react";
import CountUpComponent from "../CountUpComponent/CountUpComponent";
import bgimage1 from "../../../public/erp-manufacturing/servicesectionbgimage.png";

const data = [
    {
        id: 1,
        title: "Years Experience",
        endValue: 10,
        sign: "+",
    },
    {
        id: 2,
        title: "Projects Delivered",
        endValue: 500,
        sign: "+",
    },
    {
        id: 3,
        title: "Team Members",
        endValue: 50,
        sign: "+",
    },
    {
        id: 4,
        title: "Client Satisfaction",
        endValue: 100,
        sign: "%",
    },
];

export default function SolutionsCredibility() {
    const memoizedData = useMemo(() => data, []);

    return (
        <CountUpComponent
            countUpData={memoizedData}
            title="Credibility & Compliances"
            para="Delivering excellence in IT solutions across various industries globally with dedicated experts."
            className="md:grid-cols-4"
            backgroundImage={bgimage1.src}
        />
    );
}
