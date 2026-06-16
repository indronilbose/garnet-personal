import React from "react";
import AccordionTitle from "../ServicePage/AccordionTitle";
import QuestionAnswerAccordion from "../ServicePage/QuestionAnswerAccordion";
import Container from "../Container/Container";

type Props = {};

const accordianTitle = {
  title: "Frequently Asked Questions",
  desc: "FAQs",
};

const questionAndAnswers = [
  {
    question: "What is Low-Code Development?",
    answer:
      "Low-code development platforms (LCAPs) allow you to build applications using drag-and-drop functionality and pre-built components, with minimal coding required. This empowers citizen developers and business users to create applications that address specific needs, freeing up IT resources for more complex projects.",
  },
  {
    question: "Is Low-Code Right for My Business?",
    answer: [
      "Low-code development is a great option for businesses of all sizes who want to:",
      "● Accelerate application development: Low-code platforms significantly reduce development time compared to traditional coding",
      "● Reduce development costs: Eliminate the need for extensive custom coding and specialized developers",
      "● Empower citizen developers: Enable business users to build applications that solve their specific problems",
      "● Increase innovation: Foster a more collaborative development environment where new ideas can be quickly prototyped and tested",
    ],
  },
  {
    question: "What Types of Applications Can Be Built with Low-Code?",
    answer: [
      "A wide variety of applications can be built with low-code platforms, including:",
      "● Customer Relationship Management (CRM) systems",
      "● Enterprise Resource Planning (ERP) systems",
      "● Workflow automation tools",
      "● Data management applications",
      "● Mobile applications",
      "● Internal business tools",
      "● Many more!",
    ],
  },
  {
    question: "Do I Need Coding Experience to Use Low-Code?",
    answer:
      "In most cases, no coding experience is necessary to use low-code platforms. These platforms are designed to be user-friendly and intuitive, with drag-and-drop functionality and visual tools. However, some platforms may offer more advanced features that require some coding knowledge. Assimilate Technologies also provides training and support to help you get the most out of your low-code development experience.",
  },
  {
    question: "How Secure Are Low-Code Applications?",
    answer:
      "Reputable low-code platforms offer robust security features to ensure your applications are safe and reliable. These features include data encryption, user authentication, and access controls. Assimilate Technologies can help you choose a low-code platform that meets your security requirements.",
  },
];

const FaqSection = (props: Props) => {
  return (
    <Container>
      <AccordionTitle titleData={accordianTitle} />
      <QuestionAnswerAccordion questionAndAnswers={questionAndAnswers} />
    </Container>
  );
};

export default FaqSection;
