import SectionHeading from "@/components/HeadingComponent/SectionHeading";
import React from "react";
import ExpertiesComponent from "./ExpertiesComponent";
import Container from "@/components/Container/Container";

type Props = {};

const expertiesData = [
  {
    title: "Experience",
    text: "Years of software development and support.",
  },
  {
    title: "Expertise",
    text: "Project-based technical expertise.",
  },
  {
    title: "Ease",
    text: "Dedicated maintenance programmers.",
  },
  {
    title: "Integration",
    text: "Single vendor for diverse needs.",
  },
  {
    title: "Flexibility",
    text: "Custom pricing models",
  },
];

const benefits = [
  {
    title: "Reduced Costs",
    text: "Minimized downtime and maintenance expenses.",
  },
  {
    title: "Increased Productivity",
    text: "Enhanced operational efficiency.",
  },
  {
    title: "Improved Reliability",
    text: "Consistent software performance.",
  },
  {
    title: "Regulatory Compliance",
    text: "Adherence to updated standards.",
  },
];
const SoftwareMaintenanceExperties = (props: Props) => {
  return (
    <section className="overflow-x-hidden overflow-y-hidden mt-20">
      <Container>
        <SectionHeading
          heading="Our Software Maintenance Expertise and Advantages"
          desc="Benefit from our extensive experience and specialized knowledge in software maintenance and support"
          centerText={true}
        />
        <ExpertiesComponent expertiesData={expertiesData} benefits={benefits} />
      </Container>
    </section>
  );
};

export default SoftwareMaintenanceExperties;
