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
    question: "What are Custom Blockchain Development Solutions, and how can they benefit my business?",
    answer:
      "Custom Blockchain Development Solutions are tailored decentralized tools built to meet your unique business needs, helping you enhance transparency, security, and operational efficiency.",
  },
  {
    question: "How does blockchain technology help in improving business transparency?",
    answer: [
      "By leveraging blockchain, businesses can record transactions on an immutable ledger, ensuring data integrity and providing stakeholders with full visibility into operations.",
    ],
  },
  {
    question: "What are Smart Contracts, and why are they valuable for businesses?",
    answer: [
      "Smart Contracts are self-executing agreements coded on the blockchain that automatically enforce terms, eliminating intermediaries and reducing transaction costs for businesses.",
    ],
  },
  {
    question: "How do Blockchain Development Solutions streamline business operations?",
    answer:
      "Blockchain Development Solutions automate trust-based processes, reduce manual verification, and eliminate redundancies, making transactions faster, cheaper, and more secure.",
  },
  {
    question: "Why should businesses invest in industry-specific Blockchain solutions?",
    answer:
      "Industry-specific Blockchain solutions are designed to tackle particular challenges within each sector, ensuring your decentralized tools align closely with your industry's compliance and operational needs.",
  },
];
  

const BlockFaqSection = (props: Props) => {
  return (
    <Container>
      <AccordionTitle titleData={accordianTitle} />
      <QuestionAnswerAccordion questionAndAnswers={questionAndAnswers} />
    </Container>
  )
}

export default BlockFaqSection