import React from "react";
import { SOLUTION } from "@/utils/image-imports";
import AiWorkBanner from "./AiWorkBanner";
import Image from "../../../public/ai/Frame.png";

type Props = {};

const AiWork = (props: Props) => {
  return (
    <AiWorkBanner
      image={Image}
      title="How It Works"
      alt="How It Works"
      description=""
      buttonText=""
      link="/company/contact-us"
      margin="left-3"
    />
  );
};

export default AiWork;
