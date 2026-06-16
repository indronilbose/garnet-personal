import React from "react";
import Jumbotron from "../Jumbotron/Jumbotron";
import { HRMS } from "@/utils/image-imports";
type Props = {};

const data = {
  bgImage: `${HRMS}/hrms-jumbotron-bg.webp`,
  heading: "Transform Your HR Operations Today!",
  description:
    "Contact us to schedule a demo and experience the power of Assimilate HRMS",
  btnLink: "/company/contact-us",
  btnText: "Schedule a demo",
  alt:"Transform Your HR Operations Today!"
};

const HrmsJumbotron = (props: Props) => {
  return (
    <Jumbotron
      bgImage={data.bgImage}
      heading={data.heading}
      description={data.description}
      btnLink={data.btnLink}
      btnText={data.btnText}
      alt={data.alt}
    />
  );
};

export default HrmsJumbotron;
