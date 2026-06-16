"use client"
import React from 'react'
import AccordionTitle from './AccordionTitle'
import QuestionAnswerAccordion from './QuestionAnswerAccordion'
import Container from '../Container/Container'

type Props = {}
const questionAndAnswers = [
    {
        question: "What industries does Assimilate Technologies specialize in for custom software development?",
        answer: "We cater to a wide range of industries including healthcare, finance, e-commerce, logistics, manufacturing, IT & ITES, etc. Our team has extensive experience in developing tailored solutions that meet the unique needs of various sectors. "
    },
    {
        question: "How does Assimilate Technologies ensure seamless integration of custom software with existing systems?",
        answer: "We conduct thorough system analysis and use advanced integration tools to ensure compatibility. Our process includes detailed planning, testing, and validation phases to guarantee that our software integrates smoothly with your existing infrastructure."
    },
    {
        question: "What kind of support can clients expect post-deployment of custom software?",
        answer: "Post-deployment, we provide comprehensive support including regular updates, troubleshooting, performance monitoring, and feature enhancements. Our team is available to address any issues and ensure optimal software performance."
    },
    {
        question: "How can AI and ML solutions from Assimilate Technologies enhance decision-making?",
        answer: "Our AI and ML solutions analyze large datasets to identify patterns and trends, providing actionable insights that support strategic decision-making. These insights help businesses anticipate market changes, optimize operations, and improve customer engagement."
    },
    {
        question: "Can Assimilate Technologies' AI-ML solutions automate specific tasks within my business processes?",
        answer: "Yes, our solutions are designed to automate a variety of complex tasks, such as data entry, predictive maintenance, customer service via chatbots, and more. This automation increases efficiency and allows your team to focus on higher-value activities."
    },
    {
        question: "What tools and technologies does Assimilate Technologies use for UI & UX design?",
        answer:"We use a range of advanced design tools including Adobe XD, Sketch, Figma, and InVision. These tools help us create detailed prototypes and interactive designs that enhance user experience and streamline the design process."
    },
    {
        question: "Who can benefit from Assimilate Technologies' no-code/low-code solutions?",
        answer:"These solutions are ideal for businesses looking to accelerate development, reduce costs, and empower non-developers. Startups, small businesses, and larger enterprises looking for quick, cost-effective application development can benefit greatly."
    },
    {
        question: "What makes Assimilate Technologies different from other technology service providers?",
        answer:"Our commitment to personalized solutions, extensive industry experience, and a customer-centric approach set us apart. We prioritize understanding each client's unique needs and delivering high-quality, scalable solutions that drive long-term success."
    },
    {
        question: "What is the typical timeline for implementing a service from Assimilate Technologies?",
        answer:"The timeline varies depending on the service and project complexity. For example, custom software development may take several months, while a no-code/low-code application can be developed in a few weeks. We provide detailed timelines during the initial consultation phase."
    },
    {
        question: "How does Assimilate Technologies handle data security and privacy for its services?",
        answer:"We adhere to strict data security protocols and industry standards to protect client information. Our measures include data encryption, regular security audits, and compliance with relevant regulations like GDPR and HIPAA."
    } 
]

const accordianTitle = {
    title: "Frequently Asked Questions",
    desc: ""
}

const AccordionSection = (props: Props) => {
  return (
    <Container>
        <AccordionTitle titleData={accordianTitle} />
        <QuestionAnswerAccordion questionAndAnswers={questionAndAnswers} />
    </Container>
  )
}

export default AccordionSection