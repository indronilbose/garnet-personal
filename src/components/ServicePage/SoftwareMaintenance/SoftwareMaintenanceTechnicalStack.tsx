"use client";
import React, { useState } from "react";
import Container from "../../Container/Container";
import SectionHeading from "../../CarouselTab/SectionHeading";
import CarouselTabs from "../../CarouselTab/CarouselTabs";
import {
    bugsTracking,
    versionControl,
    virtualization,
    collaboration,
    documentation,
    cicd,
    monitoring,
    codeAnalysis

} from "../TechStackSection/teckStackImagesData";
import MainCarousel from "@/components/CarouselTab/MainCarousel";

type Props = {};

const headingData = [
    {
        title: "Our Cutting-Edge Technology Stack",
        description: "Our Technology Expertise",
    },
];

const tabHeadings = [
    {
        id: 1,
        title: "Bugs Tracking",
    },
    {
        id: 2,
        title: "Version Control",
    },
    {
        id: 3,
        title: "CI/CD",
    },
    {
        id: 4,
        title: "Monitoring",
    },
    {
        id: 5,
        title: "Virtualization",
    },
    {
        id: 6,
        title: "Collaboration",
    },
    {
        id: 7,
        title: "Code Analysis",
    },
    {
        id: 8,
        title: "Documentation",
    },
];


const SoftwareMaintenanceTechnicalStack = (props: Props) => {
    const [selectedTab, setSelectedTab] = useState(tabHeadings[0].title);

    const renderCarousel = () => {
        switch (selectedTab) {
            case "Bugs Tracking":
                return <MainCarousel imageData={bugsTracking} />;
            case "Version Control":
                return <MainCarousel imageData={versionControl} />;
            case "CI/CD":
                return <MainCarousel imageData={cicd} />;
            case "Monitoring":
                return <MainCarousel imageData={monitoring} />;
            case "Virtualization":
                return <MainCarousel imageData={virtualization} />;
            case "Collaboration":
                return <MainCarousel imageData={collaboration} />;  
            case "Code Analysis":
                return <MainCarousel imageData={codeAnalysis} />;            
            case "Documentation":
                return <MainCarousel imageData={documentation} />;
            default:
                return null;
        }
    };

    return (
        <section className="overflow-x-hidden mt-20">
            <Container>
                <SectionHeading headingData={headingData} />
                <CarouselTabs
                    tabHeadings={tabHeadings}
                    setSelectedTab={setSelectedTab}
                    selectedTab={selectedTab}
                />
                <div className="flex items-center justify-center">
                    <div className="w-[80%]">
                        <div>{renderCarousel()} </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default SoftwareMaintenanceTechnicalStack;
