import React from "react";
import Container from "../Container/Container";
import CaseStudiesHeading from "../CaseStudies/CaseStudiesHeading";
import CaseStudiesCard from "../CaseStudies/CaseStudiesCard";
import { CASE_STUDIES } from "@/utils/image-imports";

type Props = {};

const cardData = [
  {
    id: 1,
    image: `${CASE_STUDIES}/case-studies-one.webp`,
    title: "KUULIE",
    content:
      "We reduced the transport cost by 20% for a supply chain firm and productivity by 30%.",
    alt: "AI-powered learning management system with performance analytics",
  },
  {
    id: 2,
    image: `${CASE_STUDIES}/case-studies-two.webp`,
    title: "Dine-Now-Pay-Later",
    content:
      "Assimilate built India’s first fintech solution for restaurants offering effortless dining payments with an accelerated GTM strategy",
    alt: "AI-powered learning management system with performance analytics",
  },
  {
    id: 3,
    image: `${CASE_STUDIES}/case-studies-three.webp`,
    title: "TakeInLMX",
    content:
      "Robust LMS enhancing learning with mobile access, user engagement, and improved performance tracking",
    alt: "AI-powered learning management system with performance analytics",
  },
];

const heading = {
  title: "AI & ML Success Stories",
  content: "Real-world examples of our successful AI and ML implementations.",
};

const SuccessStories = (props: Props) => {
  return (
    <section className="mt-20">
      <Container>
        <CaseStudiesHeading heading={heading} />
        <CaseStudiesCard cardData={cardData} />
      </Container>
    </section>
  );
};

export default SuccessStories;
