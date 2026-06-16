import React from 'react'
import CarouselWithProgressBar from '../Carousel/CarouselWithProgressBar';
import { OUR_APPROACH } from "@/utils/image-imports";
type Props = {}

const cardsData = [
  {
    title: "CRM (Customer Relationship Management)",
    description:
      "Optimize customer interactions, automate sales processes, and enhance customer relationships to boost your business growth",
    icon: `${OUR_APPROACH}/maintenance-one.svg`,
    alt: "CRM (Customer Relationship Management)",
  },
  {
    title: "ERP (Enterprise Resource Planning)",
    description:
      "Integrate and streamline your business operations for improved efficiency, productivity, and decision-making across departments",
    icon: `${OUR_APPROACH}/maintenance-two.svg`,
    alt: "ERP (Enterprise Resource Planning)",
  },
  {
    title: "Workflow Automation",
    description:
      "Automate repetitive tasks, improve process efficiency, and enhance accuracy to save time and reduce errors",
    icon: `${OUR_APPROACH}/maintenance-one.svg`,
    alt: "ERP (Enterprise Resource Planning)",
  },
  {
    title: "Custom Applications",
    description:
      "Develop tailored applications that meet your specific business requirements, ensuring flexibility and scalability.",
    icon: `${OUR_APPROACH}/maintenance-two.svg`,
    alt: "ERP (Enterprise Resource Planning)",
  },
];

const leftSectionData = {
  title: "Streamline Your Business with Powerful No-Code, Low-Code Services",
  desc: null,
  detail: "Build custom applications tailored to your needs. From CRMs and ERPs to workflow automation, Assimilate Technologies helps you achieve your goals",
  btnText: null,
  btnLink: "/"
}

const LowCodeService = (props: Props) => {
  return (
    <CarouselWithProgressBar cardsData={cardsData} leftSectionData={leftSectionData} className="xl:mt-[103px]"/>
  )
}

export default LowCodeService