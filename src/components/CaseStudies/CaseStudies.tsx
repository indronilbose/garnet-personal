"use client";
import React from "react";
import Container from "../Container/Container";
import CaseStudiesCard from "./CaseStudiesCard";
import CaseStudiesHeading from "./CaseStudiesHeading";
import { CASE_STUDIES } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {};

const cardData = [
  {
    id: 1,
    image: `${CASE_STUDIES}/case-studies-one.webp`,
    title: "KUULIE",
    content:
            "We reduced the transport cost by 20% for a supply chain firm and productivity by 30%.",
    alt:"Success Stories of Assimilate Technologies Projects"
  },
  {
    id: 2,
    image: `${CASE_STUDIES}/case-studies-two.webp`,
    title: "Dine-Now-Pay-Later",
    content:
          "Assimilate built India’s first fintech solution for restaurants offering effortless dining payments with an accelerated GTM strategy",
    alt:"Success Stories of Assimilate Technologies Projects"
  },
  {
    id: 3,
    image: `${CASE_STUDIES}/case-studies-three.webp`,
    title: "TakeInLMX",
    content:
          "Robust LMS enhancing learning with mobile access, user engagement, and improved performance tracking",
    alt:"Success Stories of Assimilate Technologies Projects"
  },
];

const heading = {
  title: "The Best Case Studies",
  content: "Client Spotlight Stories: How We Helped Businesses Thrive",
};

const CaseStudies = (props: Props) => {
  return (
    <section className="relative xl:mt-20 lg:mt-20 md:mt-12 mt-10">
        <Container>
        <SectionHeading
          heading="The Best Case Studies"
          desc="Client Spotlight Stories: How We Helped Businesses Thrive"
          centerText={false}
        />
          <CaseStudiesCard cardData={cardData} />
        </Container>
    </section>
  );
};

export default CaseStudies;
