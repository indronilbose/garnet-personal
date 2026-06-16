
"use client";

import React from "react";
import Banner from "../Banner/Banner";
import { PRODUCTS } from "@/utils/image-imports";
import Image from "../../../public/ai/ai_data_analyst.png";
import AiBannerData from "../Banner/AiBannerData";

type Props = {};

const bannerData = {
    image: Image, 
    title: "Transform Manufacturing Data into Strategic Business Intelligence",
    alt: "AI & Data Analyst Solutions",
    description:
        "Move beyond basic reporting. Leverage AI and Machine Learning to predict demand, optimize shop floor performance, and eliminate production bottlenecks in real-time.",
    buttonText: "Request a Data Architecture Audit",
    link: "/company/contact-us",
};

const AiDataAnalystBanner = (props: Props) => {
    return (
        <AiBannerData
            image={bannerData.image}
            title={bannerData.title}
            description={bannerData.description}
            buttonText={bannerData.buttonText}
            link={bannerData.link}
            margin="left-3"
            alt={bannerData.alt}
        />
    );
};

export default AiDataAnalystBanner;
