import React from 'react'
import AccordionTitle from "./Faq/AccordionTitle";
import QuestionAnswerAccordion from "./Faq/QuestionAnswerAccordion";
import Container from "../Container/Container";

type Props = {}

const accordianTitle = {
    title: "Frequently Asked Questions",
    desc: "",
};

const questionAndAnswers = [
    {
        question: "What is an AI Data Analyst, and how can it benefit my business?",
        answer:
            "An AI Data Analyst leverages artificial intelligence and machine learning to interpret complex data sets, providing deep insights and predictive analytics that help businesses make data-driven decisions and optimize performance.",
    },
    {
        question: "How does AI enhance traditional data analytics?",
        answer: [
            "AI enhances traditional analytics by automating data processing, identifying patterns that humans might miss, and providing predictive capabilities. This leads to faster, more accurate insights and the ability to foresee future trends.",
        ],
    },
    {
        question: "Can your AI Data Analyst solutions integrating with our existing systems?",
        answer: [
            "Yes, our solutions are designed to seamlessly integrate with your existing data infrastructure and business intelligence tools, ensuring a smooth transition and immediate value addition without disrupting current operations.",
        ],
    },
    {
        question: "What industries can benefit from AI Data Analytics?",
        answer:
            "AI Data Analytics is versatile and benefits various industries including healthcare, finance, retail, manufacturing, and logistics by improving operational efficiency, customer targeting, and risk management.",
    },
    {
        question: "Is my data secure with your AI analytics solutions?",
        answer:
            "Absolutely. We prioritize data security and compliance, employing robust encryption and adhering to industry standards to ensure your sensitive business information remains protected throughout the analysis process.",
    },
];


const AiDataAnalystFaq = (props: Props) => {
    return (
        <Container>
            <AccordionTitle titleData={accordianTitle} />
            <QuestionAnswerAccordion questionAndAnswers={questionAndAnswers} />
        </Container>
    )
}

export default AiDataAnalystFaq
