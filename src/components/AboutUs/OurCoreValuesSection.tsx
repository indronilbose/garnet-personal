import React from "react";
import Image from "next/image";
import Container from "../Container/Container";
import { ABOUT_US } from "@/utils/image-imports";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {
  id: any;
  onClick: any;
};

const coreValues = [
  {
    title: "Integrity",
    content:
      "Assimilate upholds the highest standards of integrity in all our actions",
  },
  {
    title: "Customer-Centricity",
    content:
      "Our clients are at the heart of everything we do, driving us to exceed their expectations",
  },
  {
    title: "Innovation",
    content:
      "Assimilate constantly innovates to provide futuristic solutions that meet the evolving needs of our clients",
  },
  {
    title: "Collaboration",
    content:
      "Assimilate believes in the power of teamwork and collaborates closely with clients and partners to achieve shared goals",
  },
  {
    title: "Excellence",
    content:
      "Assimilate strives for excellence in every project, ensuring the highest quality and performance",
  },
];

const OurCoreValuesSection = ({ id, onClick }: Props) => {
  return (
    <section className="xl:pt-72 pt-[490px]" id={id}>
      <div className="flex flex-row items-center justify-center xl:mt-28 mt-0 relative">
        <Image
          src={`${ABOUT_US}/aboutus-frame.webp`}
          alt="Core Values of Assimilate Technologies"
          className="absolute md:object-cover xl:block lg:block md:block hidden md:h-[800px]"
          width={5760}
          height={3548}
        />
        <div className="absolute xl:py-3 md:my-0 lg:my-0 mt-28 overflow-x-hidden">
          <Container>
            <SectionHeading
              heading="Our Core Values"
              desc="Our core values guide our actions and define our culture, ensuring we deliver exceptional value to our clients and partners"
              centerText={true}
            />
            <div className="w-full grid grid-cols-1 md:grid-cols-2 md:gap-4 gap-4 xl:flex xl:flex-wrap xl:items-center xl:justify-center overflow-y-hidden overflow-x-hidden md:py-4">
              {coreValues.map((item: any, index: number) => (
                <div
                  data-aos="flip-left"
                  data-aos-duration="1000"
                  key={index}
                  className="w-full flex flex-col items-center justify-center gap-4 p-1 border border-form-border-color rounded-lg h-[200px] xl:w-[380px] xl:h-[220px] transition duration-300 ease-in-out hover:border-form-border-color hover:shadow-md hover:shadow-blue-500/50 hover:border-4 md:h-[180px]"
                >
                  <h4 className="text-white text-xl hover:text-white hover:transition-all hover:duration-150 py-1">
                    {item.title}
                  </h4>
                  <p className="text-paragraph/60 w-[80%]  font-light text-center hover:text-white hover:transition-all hover:duration-150 xl:py-2 md:py-0 lg:py-0 py-1">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
};

export default OurCoreValuesSection;
