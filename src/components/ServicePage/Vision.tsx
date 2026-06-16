import React from "react";
import JumbotronSecond from "../Jumbotron/JumbotronSecond";
import { SERVICE_SOLUTION } from "@/utils/image-imports";
type Props = {};

const Vision = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${SERVICE_SOLUTION}/staff-bg.png`}
      title="Transform Your Vision Today"
      alt="Transform Your Vision Today"
      description="Join the ranks of successful businesses with our tailored tech solutions."
      buttonText="Get a quote"
      linkHref="/company/contact-us"
      margin="left-6"
    />
  );
};

export default Vision;
