import React from "react";
import Jumbotron from "../Jumbotron/Jumbotron";
import ErpJumbotronBg from "../../../public/images/erp/erp-jumbotron.webp";
import { ERP } from "@/utils/image-imports";

type Props = {};

const data = {
  bgImage: `${ERP}/erp-jumbotron.webp`,
  heading: "Grow & Scale With ERP Next",
  alt: "Grow & Scale With ERP Next",
  description:
    "Book a cal demo with our experts to explore how ERP Next can elevate your operations.",
  btnLink: "/company/contact-us",
  btnText: "Schedule a demo",
};

const ErpJumbotron = (props: Props) => {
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

export default ErpJumbotron;
