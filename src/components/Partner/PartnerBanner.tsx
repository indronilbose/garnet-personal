import React from "react";
import Banner from "../Banner/Banner";
import { STAFF_AUG } from "@/utils/image-imports";
import PBanner from "../Banner/PBanner";

type Props = {};

const bannerData = {
  image: `${STAFF_AUG}/staff-aug-banner.png`,
  title: "Partner With Assimilate Technologies",
  alt: "Partner With Assimilate Technologies",
  description:
    "Join our partner ecosystem and scale your portfolio with ERP, AI automation, data analytics, and digital transformation solutions.",
  buttonText: "Join Now >",
  link: "/company/contact-us",

  secondButtonText: "Download Brochure",
  secondButtonLink: "/docs/Assimilate_Technologies_Partner_Brochure.pdf",
};

const PartnerBanner = (props: Props) => {
  return (
    <PBanner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link}
      secondButtonText={bannerData.secondButtonText}
      secondButtonLink={bannerData.secondButtonLink}
      margin="w-full left-0 top-0 h-full flex items-center justify-center"
      alt={bannerData.alt}
    />
  );
};

export default PartnerBanner;