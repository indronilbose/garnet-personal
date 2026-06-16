import Banner from "@/components/Banner/Banner";
import React from "react";
import { SOLUTION } from "@/utils/image-imports";

type Props = {};

const DigitalMarketingBanner = (props: Props) => {
  return (
    <Banner
      image={`${SOLUTION}/marketing-banner.webp`}
      title="Build A Strong Brand, Dominate Your Market"
      alt="Transform Your Business With Assimilate Technologies"
      description="Supercharge your visibility, foster lasting customer relationships, and stay ahead of competitors with our customized digital marketing solutions. Let’s Launch Your Growth! Strategy"
      buttonText="Schedule A Call"
      link="/company/contact-us"
      margin="left-3"
    />
  );
};

export default DigitalMarketingBanner;
