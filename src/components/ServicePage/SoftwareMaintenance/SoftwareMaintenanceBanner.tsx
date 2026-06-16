import React from "react";
import Banner from "@/components/Banner/Banner";
import { STAFF_AUG } from "@/utils/image-imports";

type Props = {};

const softwareDevBannerDetails = {
  image: `${STAFF_AUG}/staff-aug-banner.png`,
  title: "Top-Notch Software Maintenance And Support Services",
  description:
    "Ready to transform your business? Discover top-tier Software Solutions tailored to your business needs. Hire the best programmers now!",
  buttonText: "Schedule a call",
  link: "/company/contact-us",
  alt:"Ready-to-Deploy Trained and Skilled Resources"
};

const SoftwareMaintenanceBanner = (props: Props) => {
  return (
    <Banner
      image={softwareDevBannerDetails.image}
      title={softwareDevBannerDetails.title}
      alt={softwareDevBannerDetails.alt}
      description={softwareDevBannerDetails.description}
      buttonText={softwareDevBannerDetails.buttonText}
      link={softwareDevBannerDetails.link}
      margin="left-3"
    />
  );
};

export default SoftwareMaintenanceBanner;
