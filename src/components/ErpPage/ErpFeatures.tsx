import React from 'react'
import FeaturesComponent from '../Features/FeaturesComponent';
import { ERP } from "@/utils/image-imports";
type Props = {}

const featuresData = [
    {
      icon: `${ERP}/features-icon-one.svg`,
      title: "Cross-compatibility",
      alt: "Cross-compatibility",
    },
    {
      icon: `${ERP}/features-icon-two.svg`,
      title: "Production planning tool",
      alt: "Production planning tool",
    },
    {
      icon: `${ERP}/features-icon-three.svg`,
      title: "Leave and attendance management",
      alt: "Leave and attendance management",
    },
    {
      icon: `${ERP}/features-icon-four.svg`,
      title: "Employee appraisal",
      alt: "Employee appraisal",
    },
    {
      icon: `${ERP}/features-icon-five.svg`,
      title: "Multi-currency support",
      alt: "Multi-currency support",
    },
    {
      icon: `${ERP}/features-icon-six.svg`,
      title: "Expense claim submission",
      alt: "Expense claim submission",
    },
    {
      icon: `${ERP}/features-icon-seven.svg`,
      title: "Embedded reporting system",
      alt: "Embedded reporting system",
    },
    {
      icon: `${ERP}/features-icon-eight.svg`,
      title: "Social network and messaging service",
      alt: "Social network and messaging service",
    },
  ];
  
  const heading = {
      title: "Empowering Businesses with Comprehensive ERP Solutions",
      description : "Assimilate Technologies accelerates business growth through tailored ERP solutions, ensuring seamless integration and optimization. Discover the capabilities of ERP Next that streamline operations and boost productivity."
  }

const ErpFeatures = (props: Props) => {
  return (
    <FeaturesComponent heading={heading} featuresData={featuresData} />
  )
}

export default ErpFeatures