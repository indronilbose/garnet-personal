import React from 'react'
import Banner from '../Banner/Banner';
import { PRODUCTS } from "@/utils/image-imports";

type Props = {}

const bannerData = {
    image: `${PRODUCTS}/healthcare-banner.webp`,
    title: "Best Healthcare Management Software For Efficiency",
    alt: "Best Healthcare Management Software For Efficiency",
    description:
      "Enhance your healthcare operations with our comprehensive solutions. Optimize workflows, and manage hospitals and labs seamlessly.",
    buttonText: "Schedule a demo",
    link: "/company/contact-us",

  };


const HealthCareBanner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link} margin="left-3"
      alt={bannerData.alt}    />
  )
}

export default HealthCareBanner