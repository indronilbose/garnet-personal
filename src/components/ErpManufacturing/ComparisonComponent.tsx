"use client";

import Image from "next/image";
import Container from "../Container/Container";

import thumbUpIcon from "../../../public/erp-manufacturing/Thumbup.svg";
import thumbDownIcon from "../../../public/erp-manufacturing/Thumbdown.svg";

type ComparisonData = {
  without: string[];
  with: string[];
};

type Props = {
  title: string;
  data: ComparisonData;
};

const ComparisonComponent = ({ title, data }: Props) => {
  return (
    <Container>
   
      <div className="text-center mb-10" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="text-2xl md:text-3xl font-semibold text-white my-8">
          {title}
        </h2>
      </div>

  
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
     
        <div data-aos="fade-right" data-aos-duration="1000">
          <h3 className="text-xl font-semibold text-white mb-5">Without ERP:</h3>
          <ul className="space-y-4">
            {data.without.map((item, index) => (
              <li key={index} className="flex items-start gap-4 text-white">
                <Image
                  src={thumbDownIcon}
                  alt="Thumb Down"
                  width={23}
                  height={23}
                  className="mt-1 flex-shrink-0"
                />
                <span className="text-base md:text-[16px] ">{item}</span>
              </li>
            ))}
          </ul>
        </div>

    
        <div data-aos="fade-left" data-aos-duration="1000">
          <h3 className="text-xl font-semibold text-white mb-5">With ERP:</h3>
          <ul className="space-y-4">
            {data.with.map((item, index) => (
              <li key={index} className="flex items-start gap-4 text-white">
                <Image
                  src={thumbUpIcon}
                  alt="Thumb Up"
                  width={23}
                  height={23}
                  className="mt-1 flex-shrink-0"
                />
                <span className="text-[16px] md:text-[16px] ">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
};

export default ComparisonComponent;
