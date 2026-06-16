import React from "react";
import GridCardComponentTwo from "../GridCardComponent/GridCardComponentTwo";

type Props = {};

const staffModelData = [
  {
    heading: "Dedicated Team",
    title: "Full-time professionals fully integrated into your team",
  },
  {
    heading: "Project-Based",
    title: "Experts brought in for specific project needs",
  },
  {
    heading: "Skill-Specific",
    title: "Hire specialized talent for niche skills",
  },
  {
    heading: "On-Demand",
    title: "Flexible staffing to handle workload peaks",
  },
  {
    heading: "Short-Term Augmentation",
    title: "Ideal for urgent project needs, providing skilled talent for limited durations.",
  },
  {
    heading: "Long-Term Partnership",
    title: "Integrate our experts into your team for extended periods",
  },
];

const StaffModel = (props: Props) => {
  return (
    <section className="flex flex-col items-center justify-center">
      <GridCardComponentTwo
        cardData={staffModelData}
        heading="Tailored Staffing Solutions: Flexible Engagement Models"
        description="Choose the right staff augmentation model that fits your unique needs and project requirements"
      />
    </section>
  );
};

export default StaffModel;
