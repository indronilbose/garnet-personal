import React from "react";
import JumbotronSecond from "@/components/Jumbotron/JumbotronSecond";
import { SERVICE } from "@/utils/image-imports";

type Props = {};

const TransformIdeas = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${SERVICE}/image-one.webp`}
      title="Ready to Transform Your Ideas Into Reality?"
      alt="Provider of Innovative IT Solutions"
      description="We are excited to connect too!"
      buttonText="let’s talk"
      linkHref="/company/contact-us"
      margin="left-9"
    />
  );
};

export default TransformIdeas;
