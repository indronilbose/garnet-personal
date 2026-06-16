import React from "react";
import Jumbotron from "../Jumbotron/Jumbotron";
import { ERP } from "@/utils/image-imports";


type Props = {};

const data = {
  bgImage: `${ERP}/erp-jumbotron.webp`,
  heading: "Ready To Optimize Your Distribution Operations?",
  description:
    "Transform your business with Assimilate's industry-leading DMS solution. Contact us to schedule a demo.",
  btnLink: "/company/contact-us",
  btnText: "Schedule a demo",
  alt:"Grow & Scale With ERP Next"
};

const DistributionJumbotron = (props: Props) => {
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

export default DistributionJumbotron;
