import React from "react";
import JumbotronSecond from "../Jumbotron/JumbotronSecond";
import { SERVICE_SOLUTION } from "@/utils/image-imports";
type Props = {};

const NoCodeJumbotron = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${SERVICE_SOLUTION}/staff-bg.png`}
      title="Ready to Build Your Future with Assimilate’s No-Code, Low-Code Solutions?"
      alt="Banner highlighting access to trained resources for staff augmentation"
      description="Let's discuss how Assimilate Technologies can help you transform your business
with powerful, custom applications"
      buttonText="let’s talk"
      linkHref="/company/contact-us"
      margin="left-9"
    />
  );
};

export default NoCodeJumbotron;
