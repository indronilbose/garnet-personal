"use client"
import React from "react";
import Banner from "../Banner/Banner";
import { PRODUCTS } from "@/utils/image-imports";

type Props = {};

const bannerData = {
  image: `${PRODUCTS}/productbanner.webp`,
  title: "Converged Identity Solutions for the Modern Enterprise",
  description:
    "Secure your organization with Garnet's unified platform for Identity & Access Management and Endpoint Security.",
  buttonText: "Explore Products",
  link: "#products",
  alt: "Garnet Identity Security Products"
};

const ProductBanner = (props: Props) => {

  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link} margin="left-3"
      alt={bannerData.alt}
      />
      
  );
};

export default ProductBanner;
