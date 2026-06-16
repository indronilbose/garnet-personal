import React from "react";
import JumbotronSecond from "../Jumbotron/JumbotronSecond";
import { SERVICE_SOLUTION } from "@/utils/image-imports";
type Props = {};

const AimlJumbotron = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${SERVICE_SOLUTION}/staff-bg.png`}
      title="Get Started with AI & ML"
      alt="AI and ML solutions consultation call to action"
      description="Boost your business growth with intelligent automation and a competitive edge through our AI & ML solutions. Speak to us to learn more!"
      buttonText="let’s talk"
      linkHref="/company/contact-us"
      margin="left-9"
    />
  );
};

export default AimlJumbotron;
