import React from "react";
import Banner from "../Banner/Banner";
import { ERP } from "@/utils/image-imports";

type Props = {};

const bannerData = {
  image: `${ERP}/ErpBanner.webp`,
  title: "Transform Your Business With ERP Next",
  alt: "Transform Your Business With ERP Next",
  description:
    "Discover our comprehensive HRMS solution for seamless HR and payroll management.",
  buttonText: "Schedule a demo",
  link: "/products/erp-manufacture",
};

const ErpBanner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link}
      margin="left-3"
      alt={bannerData.alt}
    />
  );
};

export default ErpBanner;
