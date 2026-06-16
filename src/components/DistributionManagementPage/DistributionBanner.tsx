import React from "react";
import Banner from "../Banner/Banner";
import { PRODUCTS } from "@/utils/image-imports";

type Props = {};

const bannerData = {
  image: `${PRODUCTS}/distribution-banner.webp`,
  title: "Best Distribution Management System (DMS) Solution",
  alt: "Best Distribution Management System (DMS) Solution",
  description:
    "Transform your distribution operations with Assimilate Technologies' powerful distribution management system software.",
  buttonText: "Schedule a demo",
  link: "/company/contact-us",
};

const DistributionBanner = (props: Props) => {
  return (
    <>
      <Banner
        image={bannerData.image}
        title={bannerData.title}
        description={bannerData.description}
        buttonText={bannerData.buttonText}
        link={bannerData.link}
        margin="left-3"
        alt={bannerData.alt}
      />
    </>
  );
};

export default DistributionBanner;
