"use client";
import TechSolutionSection from "../TechSolutionSection/TechSolutionSection";
import { PRODUCTS } from "@/utils/image-imports";
import { OPERATION } from "@/utils/image-imports";


type Props = {};

const operations = [
  {
    id: 1,
    name: "Identity & Access Management (IAM)",
    title:
      "Unify identity governance, privileged access, and risk intelligence in one platform.",
    image: `${PRODUCTS}/product-operation-one.webp`,
    link: "/products/iam",
    alt: "IAM Solutions"
  },
  {
    id: 2,
    name: "Endpoint Management Platform (EMP)",
    title:
      "Secure every device and user with centralized privilege control and real-time visibility.",
    image: `${PRODUCTS}/product-operation-three.webp`,
    link: "/products/emp",
    alt: "EMP Solutions"
  },
];

const ProductBusiness = (props: Props) => {
  return (
    <div id="products">
      <TechSolutionSection
        operations={operations}
        heading="Converged Identity Solutions for Modern Security"
        desc="Garnet provides a unified platform to manage identity risk across your entire enterprise, from governance to endpoint security."
      />
    </div>
  );
};

export default ProductBusiness;
