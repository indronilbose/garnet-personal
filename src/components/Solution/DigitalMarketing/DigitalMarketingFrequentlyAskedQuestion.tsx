"use client";
import Container from "@/components/Container/Container";
import AccordionTitle from "@/components/ServicePage/AccordionTitle";
import QuestionAnswerAccordion from "@/components/ServicePage/QuestionAnswerAccordion";
import React from "react";

type Props = {};
const questionAndAnswers = [
  {
    question: "What is a full-service digital marketing agency? ",
    answer:
      "A full-service digital marketing agency offers comprehensive marketing solutions, including SEO, PPC, social media, content marketing, and more, to enhance your online presence and drive growth.",
  },
  {
    question: "How do I choose a digital performance agency? ",
    answer:
      "Look for an agency with proven expertise, a strong portfolio, industry experience, and a client-centric approach to ensure the best results for your business.",
  },
  {
    question:
      "How is Assimilate different from other performance marketing companies? ",
    answer:
      "Assimilate stands out with its extensive industry experience, global client base, dedicated contact points, strict NDAs, and data-driven, personalized marketing strategies.",
  },
  {
    question: "What does a creative digital marketing agency do? ",
    answer:
      "A creative digital marketing agency crafts innovative marketing campaigns, creates engaging content, and uses various digital channels to promote your brand and connect with your audience.",
  },
  {
    question:
      "How much does Assimilate charge for digital marketing agency services?",
    answer:
      "Our pricing varies based on the specific services and the scope of the project. Contact us for a customized quote tailored to your needs.",
  },
  {
    question: "Which online marketing services are best for my business? ",
    answer:
      "The best services for your business depend on your goals, target audience, and industry. We can help you identify the most effective strategies for your unique needs.",
  }
];

const accordianTitle = {
  title: "Frequently Asked Questions",
  desc: "",
};

const DigitalMarketingFrequentlyAskedQuestion = (props: Props) => {
  return (
    <Container>
      <AccordionTitle titleData={accordianTitle} />
      <QuestionAnswerAccordion questionAndAnswers={questionAndAnswers} />
    </Container>
  );
};

export default DigitalMarketingFrequentlyAskedQuestion;
