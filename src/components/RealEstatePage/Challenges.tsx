import React from 'react'
import { PRODUCTS } from "@/utils/image-imports";
import FeaturesComponent from '../Features/FeaturesComponent';

type Props = {}

const featuresData = [
    {
      icon: `${PRODUCTS}/icon-one.svg`,
      title: "Property Management",
      alt: "Property Management",
    },
    {
      icon: `${PRODUCTS}/icon-two.svg`,
      title: "Tenant and Lease Tracking",
      alt: "Tenant and Lease Tracking",
    },
    {
      icon: `${PRODUCTS}/icon-three.svg`,
      title: "Maintenance Scheduling",
      alt: "Maintenance Scheduling",
    },
    {
      icon: `${PRODUCTS}/icon-four.svg`,
      title: "Invoice & Cashflow Management",
      alt: "Invoice & Cashflow Management",
    },
    {
      icon: `${PRODUCTS}/icon-five.svg`,
      title: "Document Management",
      alt: "Document Management",
    },
    {
      icon: `${PRODUCTS}/icon-six.svg`,
      title: "Analytics and Reporting",
      alt: "Analytics and Reporting",
    },
    {
      icon: `${PRODUCTS}/icon-seven.svg`,
      title: "Tenant Communication",
      alt: "Tenant Communication",
    },
    {
      icon: `${PRODUCTS}/icon-eight.svg`,
      title: "Strategic Space Planning",
      alt: "Strategic Space Planning",
    },
  ];
  
  const heading = {
      title: "Solve All Your Challenges In Real Estate Management",
      description : "Essential Tools for Real Estate Management Empower your business with tools designed for the real estate industry. Solves every aspect of your real estate project management"
  }

const Challenges = (props: Props) => {
  return (
    <FeaturesComponent heading={heading} featuresData={featuresData} />
  )
}

export default Challenges