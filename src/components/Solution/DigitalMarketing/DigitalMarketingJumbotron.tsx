import React from "react";
import JumbotronSecond from "@/components/Jumbotron/JumbotronSecond";
import { ABOUT_US } from "@/utils/image-imports";


type Props = {};

const DigitalMarketingJumbtron = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${ABOUT_US}/aboutus-jumbotron.webp`}
      title="Partner with Us For Unmatched Digital Marketing Services!"
      alt="Crafting the IT Roadmap for Your Company's Success"
      description="Avail an expansive range of services, all at the best-in-industry pricing"
      buttonText="let’s talk"
      linkHref="/company/contact-us"
      margin="left-9"
    />
  );
};

export default DigitalMarketingJumbtron;
