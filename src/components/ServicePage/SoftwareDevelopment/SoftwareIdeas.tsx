import React from "react";
import GridCardComponentTwo from "@/components/GridCardComponent/GridCardComponentTwo";
import { SERVICE } from "@/utils/image-imports";
type Props = {};

const whyChooseCardData = [
  {
    icon: `${SERVICE}/project.svg`,
    title: "Defining project scope and feasibility",
    alt: "Defining project scope and feasibility"
  },
  {
    icon: `${SERVICE}/clipboard.svg`,
    title: "Gathering detailed specifications",
    alt: "Gathering detailed specifications",
  },
  {
    icon: `${SERVICE}/design.svg`,
    title: "Creating intuitive and scalable designs",
    alt: "Creating intuitive and scalable designs",
  },
  {
    icon: `${SERVICE}/group.svg`,
    title: "Expert development using cutting-edge technologies",
    alt: "Expert development using cutting-edge technologies",
  },
  {
    icon: `${SERVICE}/distributed.svg`,
    title: "Smooth deployment with minimal disruption",
    alt: "Smooth deployment with minimal disruption",
  },
  {
    icon: `${SERVICE}/robust.svg`,
    title: " Ensuring robustness through comprehensive testing",
    alt: " Ensuring robustness through comprehensive testing",
  },
  {
    icon: `${SERVICE}/support.svg`,
    title: " Proactive support to keep your software up-to-date",
    alt: " Proactive support to keep your software up-to-date",
  },
];

const SoftwareIdeas = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center">
      <GridCardComponentTwo
        cardData={whyChooseCardData}
        heading="Here is How we Convert your Ideas into an Impactful Software"
        description={""}
      />
    </section>
  );
};

export default SoftwareIdeas;
