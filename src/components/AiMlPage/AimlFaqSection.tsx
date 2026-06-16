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
      question: "What are Custom AI Development Solutions, and how can they benefit my business?",
      answer:
        "Custom AI Development Solutions are tailored AI tools built to meet your unique business needs, helping you optimize specific operations and achieve data-driven results.",
    },
    {
      question: "How do Data Science and AI solutions help in improving decision-making?",
      answer: [
        "By leveraging Data Science and AI solutions, businesses can analyze vast datasets, revealing actionable insights that aid in making informed, strategic decisions.",
      ],
    },
    {
      question: "What are Generative AI Solutions, and why are they valuable for businesses?",
      answer: [
        "Generative AI Solutions use machine learning to create new content, insights, and solutions, offering businesses innovative ways to enhance user experiences and improve efficiency.",
      ],
    },
    {
      question: "How do AI Development Solutions and ML Development Services streamline operations?",
      answer:
        "AI Development Solutions and ML Development Services automate data processing, optimize workflows, and reduce manual errors, making daily operations faster and more effective.",
    },
    {
      question: "Why should businesses invest in industry-specific AI & ML tools?",
      answer:
        "Industry-specific AI & ML tools are designed to tackle particular challenges within each industry, ensuring that your solutions align closely with the requirements and trends of your sector.",
    },
  ];
  

const AimlFaqSection = (props: Props) => {
  return (
    <Container>
      <AccordionTitle titleData={accordianTitle} />
      <QuestionAnswerAccordion questionAndAnswers={questionAndAnswers} />
    </Container>
  )
}

export default AimlFaqSection