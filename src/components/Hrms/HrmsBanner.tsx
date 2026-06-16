import React from "react";
import Banner from "../Banner/Banner";
import { HRMS } from "@/utils/image-imports";


type Props = {};

const bannerData = {
  image: `${HRMS}/hrms-banner.webp`,
  title: "The Best HRMS Software To Streamline Your HR Operations Efficiently",
  alt: "The Best HRMS Software To Streamline Your HR Operations Efficiently",
  description:
    "Discover our comprehensive HRMS solution for seamless HR and payroll management",
  buttonText: "Schedule a demo",
  link: "/company/contact-us",
};

const HrmsBanner = (props: Props) => {
  return (
    <>
      <Banner
        image={bannerData.image}
        title={bannerData.title}
        description={bannerData.description}
        buttonText={bannerData.buttonText}
        link={bannerData.link} margin="left-3.5" alt={bannerData.alt}      />
    </>
  );
};

export default HrmsBanner;
