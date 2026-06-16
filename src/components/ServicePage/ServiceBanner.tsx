import React from "react";
import Banner from "../Banner/Banner";
import { SERVICE } from "@/utils/image-imports";

type Props = {};

const bannerData = {
  image: `${SERVICE}/service-banner.webp`,
  title: "Innovative Solutions For Modern Businesses",
  description:
    "Empowering growth with tailored technology solutions. Let us help you transform your ideas into reality",
  buttonText: "Talk to us today",
  link: "/company/contact-us",
  alt:"Innovative IT Solutions for Modern Businesses"
};

const ServiceBanner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link} 
      margin="left-4"
      alt={bannerData.alt}
      
      />
  );
};

export default ServiceBanner;
