import React from "react";
import Banner from "../Banner/Banner";
import { CAREER } from "@/utils/image-imports";

type Props = {};

const bannerData = {
  image: `${CAREER}/career-banner-image.jpg`,
  title: "Become a Partner Today – Let's Transform Together!",
  alt: "Become a Partner",
  description:
    "Take your first step towards becoming an authorised Channel Partner.",
  buttonText: "Join Now",
  link: "/company/contact-us/",
};

const BecomePartner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link}
      margin="left-8"
      alt={bannerData.alt}
    />
  );
};

export default BecomePartner;

