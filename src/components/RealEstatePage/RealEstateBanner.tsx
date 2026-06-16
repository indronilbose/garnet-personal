import React from "react";
import Banner from "../Banner/Banner";
import { PRODUCTS } from "@/utils/image-imports";

type Props = {};

const bannerData = {
  image: `${PRODUCTS}/real-estate-banner.webp`,
  title: "Best Real Estate Management Software",
  description:
    "Revolutionize your real estate management with our advanced, efficient, and user-friendly solution",
  buttonText: " Schedule A Demo",
  link: "/company/contact-us",
  alt: "Best Real Estate Management Software",
};

const RealEstateBanner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link}
      margin="left-2.5"
      alt={bannerData.alt}
    />
  );
};

export default RealEstateBanner;
