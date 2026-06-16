import React from "react";
import FeaturesComponent from "../Features/FeaturesComponent";
import { SERVICE } from "@/utils/image-imports";

type Props = {};

const featuresData = [
  {
    icon: `${SERVICE}/ui-icon-one.png`,
    title:
      "We maintain open communication throughout the project, ensuring you’re always informed",
    alt: "We maintain open communication throughout the project, ensuring you’re always informed",
  },
  {
    icon: `${SERVICE}/ui-icon-two.png`,
    title:
      "Our team is always accessible and responsive, providing prompt and effective communication",
    alt: "Our team is always accessible and responsive, providing prompt and effective communication",
  },
  {
    icon: `${SERVICE}/ui-icon-three.png`,
    title:
      "We have proficiency in the latest design tools and technologies to meet your needs",
    alt: "We have proficiency in the latest design tools and technologies to meet your needs",
  },
  {
    icon: `${SERVICE}/ui-icon-four.png`,
    title:
      "Our proven track record in UI/UX design speaks to our expertise and reliability.",
    alt: "Our proven track record in UI/UX design speaks to our expertise and reliability.",
  },
  {
    icon: `${SERVICE}/ui-icon-five.png`,
    title: "We bring in the value to bring out the best ROI",
    alt: "We bring in the value to bring out the best ROI",
  },
  {
    icon: `${SERVICE}/ui-icon-six.png`,
    title:
      "Timely delivery is our commitment, ensuring your project meets deadlines without delays",
    alt: "Timely delivery is our commitment, ensuring your project meets deadlines without delays",
  },
];

const heading = {
  title: "Why Choose Assimilate Technologies?",
  description:
    "Our team leverages years of experience and advanced tools to deliver top-notch UI/UX solutions.",
};

const WhyChooseUI = (props: Props) => {
  return <FeaturesComponent heading={heading} featuresData={featuresData} />;
};

export default WhyChooseUI;
