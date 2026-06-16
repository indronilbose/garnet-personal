import React from 'react'
import Banner from '../Banner/Banner'
import { STAFF_AUG } from "@/utils/image-imports";


type Props = {}

const bannerData = {
    image: `${STAFF_AUG}/staff-aug-banner.png`,
    title: "We Add The Wow To Your User Experience",
    description:
      "Transform and Elevate your UI, UX with Assimilate",
    buttonText: "Schedule A Consultation",
    link: "/company/contact-us",
    alt:"Ready-to-Deploy Trained and Skilled Resources"
  };

const UiBanner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link}
      margin="left-2.5" 
      alt={bannerData.alt}
    />
  )
}

export default UiBanner