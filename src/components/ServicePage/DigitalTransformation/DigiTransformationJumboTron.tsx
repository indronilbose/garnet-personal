import React from "react";
import JumbotronSecond from "@/components/Jumbotron/JumbotronSecond";
import { ABOUT_US } from "@/utils/image-imports";
type Props = {};

const DigiTransformationJumbtron = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${ABOUT_US}/aboutus-jumbotron.webp`}
      title="Don't Get Left Behind. Schedule Your Free Consultation Today!"
      alt="Crafting the IT Roadmap for Your Company's Success"
      description="Our digital transformation experts are ready to help you unlock your full digital potential"
      buttonText="let’s talk"
      linkHref="/company/contact-us"
      margin="left-9"
    />
  );
};

export default DigiTransformationJumbtron;
