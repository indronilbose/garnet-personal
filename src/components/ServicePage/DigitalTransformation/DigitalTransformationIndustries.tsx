import React from "react";
import GridCardComponentTwo from "@/components/GridCardComponent/GridCardComponentTwo";

type Props = {};

const whyChooseCardData = [
  {
    heading: "Healthcare",
    title:
      "Enhance patient care with digital tools, streamlining operations, and improving data management for better outcomes.",
  },
  {
    heading: "Finance",
    title:
      "Optimize financial services with secure, efficient digital solutions for transactions, compliance, and customer experience.",
  },
  {
    heading: "eCommercealthcare",
    title:
      "Drive online sales with personalized experiences, streamlined operations, and advanced analytics for market insights.",
  },
  {
    heading: "Logistics",
    title:
      "Transform travel experiences with seamless booking systems, personalized services, and efficient operations.",
  },
  {
    heading: "Government",
    title:
      "Modernize public services with secure, citizen-centric digital solutions for better governance and service delivery.",
  },
  {
    heading: "Real Estate",
    title:
      "Enhance property management, client interactions, and market analysis with integrated digital tools and platforms.",
  },
  {
    heading: "Education",
    title:
      "Revolutionize learning experiences with interactive platforms, remote education tools, and data-driven insights.",
  },
  {
    heading: "Media & Entertainment",
    title:
      "Boost audience engagement with content personalization, seamless streaming, and advanced analytics.",
  },
  {
    heading: "Manufacturing",
    title:
      "Streamlining production processes, predictive maintenance, and supply chain management with digital technologies.",
  },
  {
    heading: "Retail",
    title:
      "Enhancing customer experiences with personalized services, efficient inventory management, and omnichannel solutions.",
  },
  {
    heading: "Automotive",
    title:
      "Innovating vehicle manufacturing, sales, and after-sales services with connected data-driven digital solutions.",
  },
];

const DigitalTransformationIndustries = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center">
      <GridCardComponentTwo
        cardData={whyChooseCardData}
        heading="Tailored Transformation for Every Industry"
        description="Our expertise spans diverse industries. We deliver industry-specific solutions that address your unique challenges"
      />
    </section>
  );
};

export default DigitalTransformationIndustries;
