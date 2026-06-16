import React from 'react'
import Banner from '../Banner/Banner';
import { STAFF_AUG } from "@/utils/image-imports";
type Props = {}
import ImageOne from "../../../public/blockchain/section.png";

const bannerData = {
  image: ImageOne,
  title: "Transform Trust Into Value Innovate With Blockchain And Web3-Driven Solutions",
  alt: "Ready-to-Deploy Trained and Skilled Blockchain Resources",
  description:
    "Empower decentralized potential to accelerate transactions, boost transparency, and automate business processes with smart contracts",
  buttonText: "Schedule A Call",
  link: "/company/contact-us",
};

const BlockchainBanner = (props: Props) => {
  return (
    <Banner
      image={bannerData.image}
      title={bannerData.title}
      alt={bannerData.alt}
      description={bannerData.description}
      buttonText={bannerData.buttonText}
      link={bannerData.link} margin="left-3" />
  )
}

export default BlockchainBanner