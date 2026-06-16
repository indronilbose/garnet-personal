import Banner from "@/components/Banner/Banner";
import React from "react";
import { STAFF_AUG } from "@/utils/image-imports";

type Props = {};

const softwareDevBannerDetails = {
  image: `${STAFF_AUG}/staff-aug-banner.png`,
  title: "On-Demand Robust Software Development",
  description:
    "Let our tech experts, skilled developers and domain-experts convert your idea into a feature-rich software.",
  buttonText: "Schedule a call",
  link: "/company/contact-us",
  alt: "Ready-to-Deploy Trained and Skilled Resources",
};

const SoftwareDevelopmentBanner = (props: Props) => {
  return (
    <Banner
      image={softwareDevBannerDetails.image}
      title={softwareDevBannerDetails.title}
      description={softwareDevBannerDetails.description}
      buttonText={softwareDevBannerDetails.buttonText}
      link={softwareDevBannerDetails.link}
      margin="left-3.5"
      alt={softwareDevBannerDetails.alt}
    />
  );
};

export default SoftwareDevelopmentBanner;
