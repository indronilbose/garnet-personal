import React from "react";
import GridCardComponentTwo from "../GridCardComponent/GridCardComponentTwo";
import { SERVICE } from "@/utils/image-imports";

import img1 from "../../../public/erp-manufacturing/discovery.svg"
import img2 from "../../../public/erp-manufacturing/roadmap.svg"
import img3 from "../../../public/erp-manufacturing/datamigration.svg"
import img4 from "../../../public/erp-manufacturing/training.svg"
import img5 from "../../../public/erp-manufacturing/customersupport.svg"




type Props = {};

const whyChooseCardData = [
  {
    icon: img1,
    heading: "Discovery & ROI Assessment",
    title: "Identify current losses & ERP potential",
    alt: "Identify current losses & ERP potential",
  },
  {
    icon: img2,
    heading: "Tailored ERP Roadmap",
    title: "Match platform to your budget & industry needs",
    alt: "Match platform to your budget & industry needs",
  },
  {
    icon: img3,
    heading: "Implementation & Data Migration",
    title: "Seamless rollout with minimal downtime",
    alt: "Seamless rollout with minimal downtime",
  },
  {
    icon: img4,
    heading: "Training & Go-Live",
    title: "Empower teams to use ERP effectively",
    alt: "Empower teams to use ERP effectively",
  },
  {
    icon: img5,
    heading: "Continuous Support",
    title: "SLA-driven post-implementation optimization",
    alt: "SLA-driven post-implementation optimization",
  },

];

const ErpManuServiceSolution = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center mb-20 bg-gray-900">
      <GridCardComponentTwo
        cardData={whyChooseCardData}
        heading="Our Services and Solutions"
        description={"Our On-Demand Services"}
      />
    </section>
  );
};

export default ErpManuServiceSolution;
