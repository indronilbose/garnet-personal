import Banner from "@/components/Banner/Banner";
import React from "react";
import { SOLUTION } from "@/utils/image-imports";


type Props = {};

const DigitalTransformationBanner = (props: Props) => {
  return (
      <Banner
        image={`${SOLUTION}/marketing-banner.webp`}
        title="Transform Your Business With Assimilate Technologies"
        alt="Transform Your Business With Assimilate Technologies"
        description="Discover comprehensive digital transformation services and solutions tailored to your success. Empower your business with advanced digital transformation solutions and strategies for a thriving digital future"
        buttonText="Schedule A Consultation"
        link="/company/contact-us"
        margin="left-3"
      />
  );
};

export default DigitalTransformationBanner;
