import React from "react";
import JumbotronSecond from "../Jumbotron/JumbotronSecond";
import { SERVICE_SOLUTION } from "@/utils/image-imports";



type Props = {};

const StaffAugmentation = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${SERVICE_SOLUTION}/staff-bg.png`}
      title="Access to Trained Resources - Staff Augmentation"
      description="Easily ramp up and ramp down resources via staff augmentation. Get access to go-live ready resources from our pool of trained and skilled engineers. Cut down on your time to be ready with "
      buttonText="Explore Now"
      linkHref="/services/staff-augmentation-services"
      margin="left-5"
      alt="Banner highlighting access to trained resources for staff augmentation"

    />
  );
};

export default StaffAugmentation;
