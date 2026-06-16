import React from "react";
import JumbotronSecond from "../Jumbotron/JumbotronSecond";
import { SERVICE_SOLUTION } from "@/utils/image-imports";
import Image from "../../../public/blockchain/get_started.png";

type Props = {};

const BlockJumbotron = (props: Props) => {
 return (
  <JumbotronSecond
    bgImage={Image}
    title="Get Started with Blockchain"
    alt="Blockchain solutions consultation call to action"
    description="Accelerate your business growth with decentralized technology and a competitive edge through our Blockchain & Web3 solutions. Speak to us to learn more!"
    buttonText="let's talk"
    linkHref="/company/contact-us"
    margin="left-9"
  />
);
};

export default BlockJumbotron;
