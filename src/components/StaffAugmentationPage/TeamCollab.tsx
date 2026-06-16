import React from "react";
import JumbotronSecond from "../Jumbotron/JumbotronSecond";
import { STAFF_AUG } from "@/utils/image-imports";

type Props = {};

const TeamCollab = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${STAFF_AUG}/staff-jumbotron.webp`}
      title="Ready to Extend your Team with Assimilates Experts?"
      alt="Ready to Extend your Team with Assimilates Experts?"
      description="Evaluate profiles of our team. Let's talk!"
      buttonText="Schedule a demo"
      linkHref="/company/contact-us"
      margin="left-3.5"
    />
  );
};

export default TeamCollab;
