import React from 'react'
import Banner from '../Banner/Banner';
import { STAFF_AUG } from "@/utils/image-imports";
type Props = {}

const bannerData = {
    image: `${STAFF_AUG}/staff-aug-banner.png`,
    title: "Transform Data Into Insights Innovate With AI And ML-Driven Solutions",
    alt: "Ready-to-Deploy Trained and Skilled Resources",
    description:
      "Empower human potential to accelerate decision-making, boost productivity, and automate business processes",
    buttonText: " Schedule A Call",
    link: "/company/contact-us",
  };

const AimlBanner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      alt={bannerData.alt}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link} margin="left-3"  />
  )
}

export default AimlBanner