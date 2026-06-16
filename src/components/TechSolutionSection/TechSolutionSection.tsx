import React from "react";
import OperationCard from "../Operation/OperationCard";
import Container from "../Container/Container";
import OperationMobileViewCarousel from "../Operation/OperationMobileViewCarousel";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {
  operations: any;
  heading: any;
  desc: any;
};

const TechSolutionSection = ({ operations, heading, desc }: Props) => {
  const SectionHead = () => (
    <>
      <SectionHeading
          heading={heading}
          desc={desc}
          centerText={true}
        />
    </>
  );

  return (
    <section className="mt-[80px]">
      <Container>
        <div className="hidden md:block">
          <SectionHead />
          <OperationCard operations={operations} />
        </div>
      </Container>
      <Container className="block md:hidden my-16">
        <SectionHead />
        <OperationMobileViewCarousel operations={operations} />
      </Container>
    </section>
  );
};

export default TechSolutionSection;
