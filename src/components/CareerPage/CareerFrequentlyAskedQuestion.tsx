"use client"
import React from 'react'
import AccordionTitle from '../ServicePage/AccordionTitle'
import QuestionAnswerAccordion from '../ServicePage/QuestionAnswerAccordion'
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
    }
]

const accordianTitle = {
    title: "Frequently Asked Questions",
    desc: "FAQs"
}

const CareerFrequenthlyAskedQuestion = (props: Props) => {
  return (
    <Container className='mt-20'>
        <AccordionTitle titleData={accordianTitle} />
        <QuestionAnswerAccordion questionAndAnswers={questionAndAnswers} />
    </Container>
  )
}

export default CareerFrequenthlyAskedQuestion