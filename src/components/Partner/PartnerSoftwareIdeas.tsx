import React from "react";
import GridCardComponentTwo from "@/components/GridCardComponent/GridCardComponentTwo";
import { SERVICE } from "@/utils/image-imports";
import ImageOne from "../../../public/Partner-icon/partner_one.svg";
import ImageTwo from "../../../public/Partner-icon/partner_two.svg";
import ImageThree from "../../../public/Partner-icon/partner_three.svg";
import ImageFour from "../../../public/Partner-icon/partner_four.svg";
import ImageFive from "../../../public/Partner-icon/partner_five.svg";
import ImageSix from "../../../public/Partner-icon/partner_six.svg";
import ImageSeven from "../../../public/Partner-icon/partner_seven.svg";

type Props = {};

const partnerCardData = [
  {
    icon: ImageOne,
    title: "IT Consultants",
    alt: "IT Consultants",
  },
  {
  icon: ImageTwo,
    title: "Business Advisory Firms",
    alt: "Business Advisory Firms",
  },
  {
   icon: ImageThree,
    title: "System Integrators",
    alt: "System Integrators",
  },
  {
    icon: ImageFour,
    title: "Industry Experts",
    alt: "Industry Experts",
  },
  {
   icon: ImageFive,
    title: "Digital Transformation Enthusiasts",
    alt: "Digital Transformation Enthusiasts",
  },
  {
   icon: ImageSix,
    title: "Freelancers/Agency Owners",
    alt: "Freelancers/Agency Owners",
  },
  {
     icon: ImageSeven,
    title: "Training & Coaching Institutions",
    alt: "Training & Coaching Institutions",
  },
];

const PartnerSoftwareIdeas = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center">
      <GridCardComponentTwo
        cardData={partnerCardData}
        heading="Who Should Partner"
        description={""}
      />
    </section>
  );
};

export default PartnerSoftwareIdeas;
