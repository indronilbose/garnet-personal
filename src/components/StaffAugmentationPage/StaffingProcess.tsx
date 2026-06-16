"use client";
import React, { useEffect } from "react";
import Container from "../Container/Container";
import SectionHeading from "../HeadingComponent/SectionHeading";
import AOS from "aos";
import "aos/dist/aos.css";

const headingData = {
  heading: "Streamlined Staffing Process",
  para: "Our process ensures seamless integration and success.",
};

const staffData = [
  {
    title: "Needs Assessment",
    desc: "Understanding your specific requirements",
  },
  {
    title: "Talent Sourcing",
    desc: "Identifying the best candidates",
  },
  {
    title: "Screening",
    desc: "Rigorous vetting process",
  },
  {
    title: "Onboarding",
    desc: "Smooth and quick integration",
  },
  {
    title: "Ongoing Support",
    desc: "Continuous assistance and optimization",
  },
];

const StaffingProcess = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <section className="overflow-x-hidden mt-20">
      <Container>
        <SectionHeading
          heading="Streamlined Staffing Process"
          centerText={true}
          desc="Our process ensures seamless integration and success."
        />
        <div className="w-full flex flex-col gap-3 item-center justify-center md:grid md:grid-cols-2 md:items-center md:justify-center md:gap-3 xl:flex xl:flex-row xl:items-center xl:justify-center xl:gap-3 xl:py-0 relative">
          {staffData.map((data, index) => (
            <>
              <div
                data-aos="flip-up"
                data-aos-duration="1000"
                key={index}
                className="p-2 h-[240px] xl:w-[240px] xl:h-[240px] lg:h-[240px] md:h-[240px] rounded-lg bg-card-gradient flex flex-col gap-3 items-center justify-center"
              >
                <h2 className="text-xl text-paragraph text-center">
                  {data.title}
                </h2>
                <p className="text-center text-md text-paragraph/60 font-light hover:text-white transition-all duration-150">
                  {data.desc}
                </p>
              </div>
            </>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default StaffingProcess;
