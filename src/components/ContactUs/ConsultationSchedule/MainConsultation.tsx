import Container from "@/components/Container/Container";
import React from "react";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";

type Props = {};

const MainConsultation = (props: Props) => {
  return (
    <section className="py-10 md:py-12 xl:py-20">
      <Container className="flex flex-col item-start justify-start gap-6 xl:flex-row">
        <LeftSection />
        <RightSection />
      </Container>
    </section>
  );
};

export default MainConsultation;
