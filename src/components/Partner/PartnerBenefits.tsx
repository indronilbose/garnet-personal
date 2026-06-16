
"use client";
import React from "react";
import Container from "../Container/Container";
import SectionHeading from "../HeadingComponent/SectionHeading";
import { SERVICE } from "@/utils/image-imports";
import ImageOne from "../../../public/Partner-icon/partner_benefits_one.svg";
import ImageTwo from "../../../public/Partner-icon/partner_benefits_two.svg";
import ImageThree from "../../../public/Partner-icon/partner_benefits_three.svg";
import ImageFour from "../../../public/Partner-icon/partner_benefits_four.svg";
import Image from "next/image";

type Props = {};

const heading = {
  title: "Partner Benefits",
  content: "",
};

const partnerBenefitData = [
  {
    id: 1,
    icon: ImageFour,
    title: "Comprehensive Training",
    text: "Access to detailed product training, certification programs, and ongoing educational resources.",
  },
  {
    id: 2,
    icon: ImageThree,
    title: "Marketing & Sales Support",
    text: "Co-branded marketing materials, lead generation support, and sales enablement tools.",
  },
  {
    id: 3,
    icon: ImageTwo,
    title: "Dedicated Partner Success Manager",
    text: "Personal point of contact to guide you through onboarding and ongoing partnership activities.",
  },
  {
    id: 4,
    icon: ImageOne,
    title: "Global Recognition",
    text: "Join a prestigious network of partners with opportunities for awards and public recognition.",
  },
];

const PartnerBenefits = (props: Props) => {
  return (
    <section className="mt-20">
      <Container>
        <SectionHeading
          heading={heading.title}
          centerText={true} desc={undefined} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

          {partnerBenefitData.map((item) => (
            <div
              key={item.id}
              className="bg-[#0f1a2b] border border-white/10 rounded-xl px-6 py-6 shadow-lg 
              transition-all hover:shadow-xl hover:border-white/20"
            >
              <div className="flex items-start gap-4">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
                <div>
                  <h3 className="text-white text-lg font-semibold tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-sm mt-2 leading-6">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}

        </div>
      </Container>
    </section>
  );
};

export default PartnerBenefits;
