import React from "react";
import GridCardComponentTwo from "../GridCardComponent/GridCardComponentTwo";
import { SERVICE } from "@/utils/image-imports";

type Props = {};

const uiUxCardData = [
  {
    icon: `${SERVICE}/project.svg`,
    title: "User-Centered Designs",
    alt: "User-Centered Designs",
  },
  {
    icon: `${SERVICE}/clipboard.svg`,
    title: "Responsive Interfaces",
    alt: "Responsive Interfaces",
  },
  {
    icon: `${SERVICE}/design.svg`,
    title: "Intuitive Navigation",
    alt: "Intuitive Navigation",
  },
  {
    icon: `${SERVICE}/group.svg`,
    title: "Engaging Visuals",
    alt: "Engaging Visuals",
  },
  {
    icon: `${SERVICE}/distributed.svg`,
    title: "Seamless Interactions",
    alt: "Seamless Interactions",
  },
  {
    icon: `${SERVICE}/robust.svg`,
    title: "Cross-Platform Compatibility",
    alt: "Cross-Platform Compatibility",
  },
  {
    icon: `${SERVICE}/support.svg`,
    title: "Rapid Prototyping",
    alt: "Rapid Prototyping",
  },
];

const UiUxFeatures = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center">
      <GridCardComponentTwo
        cardData={uiUxCardData}
        heading="Compelling Features of Our UI/UX Services"
        description="Experience superior design with our standout UI/UX features."
      />
    </section>
  );
};

export default UiUxFeatures;
