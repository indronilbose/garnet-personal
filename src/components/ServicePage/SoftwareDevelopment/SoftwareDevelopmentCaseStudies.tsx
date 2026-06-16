"use client";
import React from "react";
import Container from "@/components/Container/Container";
import CaseStudiesHeading from "@/components/CaseStudies/CaseStudiesHeading";
import CaseStudiesCard from "@/components/CaseStudies/CaseStudiesCard";
import { SERVICE } from "@/utils/image-imports";

type Props = {};

const cardData = [
  {
    id: 1,
    image: `${SERVICE}/case-studies-one.webp`,
    title: "KUULIE",
    alt: "AI-powered learning management system with performance analytics",
    content:
      "We reduced the transport cost by 20% for a supply chain firm and productivity by 30%.",
  },

  {
    id: 2,
    image: `${SERVICE}/case-studies-two.webp`,
    title: "Dine-Now-Pay-Later",
    alt: "AI-powered learning management system with performance analytics",
    content:
      "Assimilate built India’s first fintech solution for restaurants offering effortless dining payments with an accelerated GTM strategy",
  },

  {
    id: 3,
    image: `${SERVICE}/case-studies-three.webp`,
    title: "TakeInLMX",
    alt: "AI-powered learning management system with performance analytics",
    content:
      "Robust LMS enhancing learning with mobile access, user engagement, and improved performance tracking",
  },
];

const heading = {
  title: "Success Stories with Our Clients",
  content: "Discover how we’ve transformed businesses.",
};

const SoftwareDevelopmentCaseStudies = (props: Props) => {
  return (
    <section className="mt-20">
      <Container>
        <CaseStudiesHeading heading={heading} />
        <CaseStudiesCard cardData={cardData} />
      </Container>
    </section>
  );
};

export default SoftwareDevelopmentCaseStudies;
