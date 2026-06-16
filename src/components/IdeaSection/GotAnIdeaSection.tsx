import React from "react";
import Container from "../Container/Container";
import Link from "next/link";
// import Button from "../Button/Button";
import dynamic from "next/dynamic";

const Button = dynamic(
  () => import("../Button/Button"),
  {
    ssr: false,
  }
);

type Props = {};

const GotAnIdeaSection = (props: Props) => {
  return (
    <section className="mt-20">
      <Container className="flex flex-col gap-4 md:p-10 md:flex md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-white text-3xl font-medium">Got an idea?</h2>
          <p className="text-white mt-4 text-2xl">
            We are excited to transform it into a product!
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Link href="/services/digital-transformation">
            <button className="border border-white text-white py-3 px-6 rounded-lg text-lg font-medium min-w-[161px] min-h-[52px]">
            KNOW MORE
            </button>
          </Link>
          <Button buttonText="CONTACT US" link="/company/contact-us" spanMargin="left-6"  />
        </div>
      </Container>
    </section>
  );
};

export default GotAnIdeaSection;
