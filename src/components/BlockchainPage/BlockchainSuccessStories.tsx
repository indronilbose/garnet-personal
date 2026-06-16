import React from "react";
import Container from "../Container/Container";
import CaseStudiesHeading from "../CaseStudies/CaseStudiesHeading";
import CaseStudiesCard from "../CaseStudies/CaseStudiesCard";
import { CASE_STUDIES } from "@/utils/image-imports";
import ImageOne from "../../../public/blockchain/blockchain.jpg";
import ImageTwo from "../../../public/blockchain/blockchain_one.jpg";
import ImageThree from "../../../public/blockchain/blockchain_two.jpg";

type Props = {};

const cardData = [
  {
    id: 1,
    image: ImageOne,
    title: "SupplyLedger",
    content:
      "We improved supply chain transparency by 40% for a logistics firm using blockchain-based traceability.",
    alt: "Blockchain-powered supply chain traceability platform",
  },
  {
    id: 2,
    image: ImageTwo,
    title: "CryptoSettle",
    content:
      "Assimilate built a decentralized cross-border payment solution reducing transaction costs by 60% with smart contracts.",
    alt: "Decentralized cross-border payment solution using smart contracts",
  },
  {
    id: 3,
    image: ImageThree,
    title: "TokenVerify",
    content:
      "Blockchain-based credential verification platform ensuring tamper-proof academic and professional records.",
    alt: "Blockchain credential verification and digital identity platform",
  },
];

const heading = {
  title: "Blockchain Success Stories",
  content: "Real-world examples of our successful blockchain and Web3 implementations.",
};

const BlockchainSuccessStories = (props: Props) => {
  return (
    <section className="mt-20">
      <Container>
        <CaseStudiesHeading heading={heading} />
        <CaseStudiesCard cardData={cardData} />
      </Container>
    </section>
  );
};

export default BlockchainSuccessStories;
