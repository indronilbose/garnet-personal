import React from "react";
import JumbotronSecond from "../Jumbotron/JumbotronSecond";
import { ABOUT_US } from "@/utils/image-imports";


type Props = {};

const AboutUsJumboTron = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${ABOUT_US}/aboutus-jumbotron.webp`}
      title="Let's Craft the IT Roadmap for Your Company’s  Success"
      description="Partner with Assimilate Technologies and witness how our tailored IT solutions can drive businesses forward"
      buttonText="let’s talk"
      linkHref="/company/contact-us"
      margin="left-9"
      alt="Crafting the IT Roadmap for Your Company's Success"
    />
  );
};

export default AboutUsJumboTron;
