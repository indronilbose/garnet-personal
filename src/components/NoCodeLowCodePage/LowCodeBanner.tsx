import React from "react";
import Banner from "../Banner/Banner";
import { STAFF_AUG } from "@/utils/image-imports";
type Props = {};

const bannerData = {
  image: `${STAFF_AUG}/staff-aug-banner.png`,
  title: "Build Faster And Better With No-Code, Low-Code",
  alt: "Ready-to-Deploy Trained and Skilled Resources",
  description: "Accelerate GTM with our no-code and low-code platform. Mitigate Risks. Reduce Cost. Improve Productivity",
  buttonText: " Schedule A Call",
  link: "/company/contact-us",
};

const LowCodeBanner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link} margin="left-2.5"
      alt={bannerData.alt}    
      />
  );
};

export default LowCodeBanner;
