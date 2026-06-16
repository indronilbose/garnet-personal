import React from 'react'
import { HRMS } from "@/utils/image-imports";
import FeaturesComponent from '../Features/FeaturesComponent';

type Props = {}

const featuresData = [
    {
      icon: `${HRMS}/features-icon-one.svg`,
      title: "Patient Registration",
      alt: "Patient Registration"
    },
    {
      icon: `${HRMS}/features-icon-two.svg`,
      title: "Appointment Scheduling",
      alt: "Appointment Scheduling"
    },
    {
      icon: `${HRMS}/features-icon-three.svg`,
      title: "Medical Records Management",
      alt: "Medical Records Management"
    },
    {
      icon: `${HRMS}/features-icon-four.svg`,
      title: "Billing and Invoicing",
      alt: "Billing and Invoicing",
    },
    {
      icon: `${HRMS}/features-icon-five.svg`,
      title: "Insurance Claims Processing",
      alt: "Insurance Claims Processing",
    },
    {
      icon: `${HRMS}/features-icon-six.svg`,
      title: " Inventory Management",
      alt: " Inventory Management"
    },
    {
      icon: `${HRMS}/features-icon-seven.svg`,
      title: "Reporting and Analytics",
      alt: "Reporting and Analytics"
    },
    {
      icon: `${HRMS}/features-icon-eight.svg`,
      title: "Telehealth Integration",
      alt: "Telehealth Integration"
    },
  ];
  
  const heading = {
      title: "Optimize Every Healthcare Operation",
      description : "Our software offers comprehensive functions to simplify and enhance healthcare management."
  }

const HealtcareOperation = (props: Props) => {
  return (
    <FeaturesComponent heading={heading} featuresData={featuresData} />
  )
}

export default HealtcareOperation