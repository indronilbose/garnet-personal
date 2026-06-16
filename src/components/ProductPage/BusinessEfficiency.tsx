"use client";
import React from "react";
import JumbotronSecond from "../Jumbotron/JumbotronSecond";
import { PRODUCTS } from "@/utils/image-imports";

type Props = {};

const BusinessEfficiency = (props: Props) => {
  return (
    <JumbotronSecond
      bgImage={`${PRODUCTS}/product-image.webp`}
      title="Secure Your Identity Perimeter with Garnet"
      description="Experience the power of converged identity security. Protect your enterprise with Garnet's unified IAM and EMP platform."
      buttonText="Request a Demo"
      linkHref="/contact-us"
      margin="left-6"
      alt="Secure Your Identity Perimeter with Garnet"
    />
  );
};

export default BusinessEfficiency;
