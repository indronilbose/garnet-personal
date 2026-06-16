"use client";
import Container from "@/components/Container/Container";
import React, { useState } from "react";
import IntelligenceDetailsSection from "../ServicePage/DigitalTransformation/IntelligenceDetailsSection";
import IntelligenceListSection from "../ServicePage/DigitalTransformation/IntelligenceListSection";
import { DIGITAL_TRANSFORMATION } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";
import Image from "../../../public/ai/advanced_modeling.png";
import Icon from "../../../public/ai/AiMlFeatures.png";
import IconOne from "../../../public/ai/AiMlFeaturesOne.png";
import IconTwo from "../../../public/ai/AiMlFeaturesTwo.png";
import IconThree from "../../../public/ai/AiMlFeaturesThree.png";
import AiIntelligenceDetailsSection from "./AiIntelligenceDetailsSection";

type Props = {};

const heading = {
    title:
        "Advanced Analytics & Predictive Modeling",
    content: "Harness the power of machine learning to drive efficiency and reduce costs across your manufacturing operations.",
};

const data = [
    {
        id: 1,
        image: Icon,
        image2: Image,
        title: "Predictive Maintenance (PdM)",
        alt: "Predictive Maintenance (PdM)",
        content:
            "Utilize IoT sensor data and ML algorithms to predict equipment failure before it occurs, extending asset lifecycle.",
    },
    {
        id: 2,
        image: IconOne,
        image2: Image,
        title: "Demand Forecasting",
        alt: "Demand Forecasting",
        content:
            "Move beyond historical averages. Our AI models analyze seasonal trends, market shifts, and historical sales to predict future inventory requirements with >90% accuracy.",
    },
    {
        id: 3,
        image: IconTwo,
        image2: Image,
        title: "Price Forecasting",
        alt: "Price Forecasting",
        content:
            "AI-driven procurement analysis to assist purchasing teams in buying raw materials at optimal market rates.",
    },
    {
        id: 4,
        image: IconThree,
        image2: Image,
        title: "Computer Vision for Quality",
        alt: "Computer Vision for Quality",
        content:
            "Automated defect detection using image recognition to ensure 100% quality compliance without manual inspection.",
    },
];

const AiAdvancedModeling = (props: Props) => {
    const [selectedItemId, setSelectedItemId] = useState(1);

    const handleItemClick = (id: number) => {
        setSelectedItemId(id);
    };

    return (
        <section className="mt-20">
            <Container>
                <SectionHeading
                    heading={heading.title}
                    desc={heading.content}
                    centerText={false}
                    headingClassName="text-3xl md:text-5xl font-bold font-display text-white mb-4"
                    descClassName="text-base md:text-lg text-white/70 mb-10 md:w-[80%]"
                />
                <div className="flex flex-col gap-3 lg:flex lg:flex-row lg:justify-between lg:gap-12 mt-10">
                    <AiIntelligenceDetailsSection data={data} onItemClick={handleItemClick} />

                    <IntelligenceDetailsSection
                        selectedItem={selectedItemId}
                        data={data}
                    />
                </div>
            </Container>
        </section>
    );
};

export default AiAdvancedModeling;
