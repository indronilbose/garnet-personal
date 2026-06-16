import React from "react";
import Jumbotron from "../Jumbotron/Jumbotron";
import { PRODUCTS } from "@/utils/image-imports";

type Props = {};

const data = {
  bgImage: `${PRODUCTS}/healthcare-jumbotron.webp`,
  heading: "Transform Your Healthcare Management Today!",
  description:
    "Experience the benefits of our seamless healthcare management solutions",
  btnLink: "/company/contact-us",
  btnText: "Schedule a demo",
  alt:"Transform Your Healthcare Management Today!"
};

const HealthcareJumbotron = (props: Props) => {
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

export default HealthcareJumbotron;
