import React from "react";
import Banner from "../Banner/Banner";
import { STAFF_AUG } from "@/utils/image-imports";
type Props = {};

const bannerData = {
  image: `${STAFF_AUG}/staff-aug-banner.png`,
  title: "Trained. Skilled Resources - Ready To Be Deployed!",
  alt: "Ready-to-Deploy Trained and Skilled Resources",
  description:
    "Hire from a pool of experienced resources. Get the flexibility to ramp up and ramp down your team size based on need",
  buttonText: "Check out the profiles",
  link: "/company/contact-us",
};

const StaffAugBanner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link} margin="left-3"
      alt={bannerData.alt}    />
  );
};

export default StaffAugBanner;
