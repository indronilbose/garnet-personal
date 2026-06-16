import React from "react";
import Jumbotron from "../Jumbotron/Jumbotron";
import { PRODUCTS } from "@/utils/image-imports";

type Props = {};

const data = {
  bgImage: `${PRODUCTS}/real-estate-jumbotron.webp`,
  heading: "Take Your Real Estate Business To The Next Level",
  alt: "Take Your Real Estate Business To The Next Level",
  description:
    "Discover the power of innovation with Assimilate Technologies",
  btnLink: "/company/contact-us",
  btnText: "Schedule a demo",
};

const RealEstateJumbotron = (props: Props) => {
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

export default RealEstateJumbotron;
