import React from "react";
import JumbotronSecond from "../Jumbotron/JumbotronSecond";
import { SERVICE_SOLUTION } from "@/utils/image-imports";


type Props = {};

const UiUxJumbotron = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${SERVICE_SOLUTION}/staff-bg.png`}
      title="Transform Your Digital Presence Today"
      alt="Transform Your Digital Presence Today"
      description="Get in touch to enhance your user experience and drive business growth"
      buttonText="let’s talk"
      linkHref="/company/contact-us"
      margin="left-9"
    />
  );
};

export default UiUxJumbotron;
