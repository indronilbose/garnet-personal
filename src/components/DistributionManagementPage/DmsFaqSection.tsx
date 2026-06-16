import React from 'react'
import AccordionTitle from "../ServicePage/AccordionTitle";
import QuestionAnswerAccordion from "../ServicePage/QuestionAnswerAccordion";
import Container from "../Container/Container";

type Props = {}

const accordianTitle = {
    title: "FAQs",
    desc: "",
  };
  
  const questionAndAnswers = [
    {
      question: "What is a Distribution Management System (DMS)?",
      answer:
        "A Distribution Management System (DMS) is a software solution designed to streamline and manage distribution processes, including inventory management, order processing, and transportation tracking.",
    },
    {
      question: "How do DMS software solutions help improve distribution efficiency?",
      answer: [
        "DMS software solutions help automate workflows, track inventory in real-time, and provide data-driven insights for better decision-making, ultimately leading to reduced operational costs and increased efficiency.",
      ],
    },
    {
      question: "What industries benefit the most from Assimilate’s DMS solutions?",
      answer: [
        "Our DMS software is ideal for retail, manufacturing, pharmaceuticals, logistics, and more, thanks to its flexibility and customization capabilities.",
      ],
    },
    {
      question: "Can the DMS integrate with existing ERP systems?",
      answer:
        "Yes, Assimilate’s DMS solution seamlessly integrates with various ERP systems, allowing for real-time data sharing and process synchronization across platforms.",
    },
  ];
  

const DmsFaqSection = (props: Props) => {
  return (
    <Container>
      <AccordionTitle titleData={accordianTitle} />
      <QuestionAnswerAccordion questionAndAnswers={questionAndAnswers} />
    </Container>
  )
}

export default DmsFaqSection