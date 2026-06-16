import React from "react";
import Container from "../Container/Container";
import { useInView } from "react-intersection-observer";
import dynamic from "next/dynamic";

const CountUp = dynamic(() => import("react-countup"), { ssr: false });

type Props = {
  countUpData: any;
  title: any;
  para: any;
  className?: string;
  extraLine?: string;
  backgroundImage?: string;
};

const CountUpComponent = ({
  countUpData,
  title,
  para,
  className,
  extraLine,
  backgroundImage,
}: Props) => {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  return (
    <section
      className={`mt-20 transition-colors duration-300 ${backgroundImage
          ? "bg-no-repeat bg-cover bg-center"
          : "bg-white dark:bg-gray-900"
        }`}
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}
    >
      <Container className="overflow-x-hidden">
        <div className="w-full pt-6 flex justify-center">
          <div className="w-full md:w-[80%] flex flex-col gap-4">
            <h2
              className={`text-3xl md:text-4xl font-medium text-center tracking-wide transition-colors ${backgroundImage
                  ? "text-white"
                  : "text-gray-900 dark:text-white"
                }`}
            >
              {title}
            </h2>
            <p
              className={`text-sm md:text-base text-center tracking-wide transition-all duration-300 ${backgroundImage
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                }`}
            >
              {para}
            </p>
          </div>
        </div>

        <div
          ref={ref}
          className={`w-full grid grid-cols-2 md:grid-cols-3 gap-2 py-8 items-start justify-center ${className || ""
            }`}
        >
          {countUpData.map((item: any) => (
            <div
              key={item.id}
              className="flex flex-col items-center justify-center gap-2 text-paragraph"
            >
              <h4
                className={`text-3xl xl:text-5xl md:text-3xl font-medium text-center transition-colors ${backgroundImage
                    ? "text-white"
                    : "text-blue-600 dark:text-blue-400"
                  }`}
              >
                {inView && <CountUp start={0} end={item.endValue} />}
                <span>{item.sign}</span>
              </h4>
              <p
                className={`text-sm md:text-base transition-all duration-300 text-center font-extralight tracking-wide ${backgroundImage
                    ? "text-gray-300 hover:text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                  }`}
              >
                {item.title}
              </p>
            </div>
          ))}
        </div>


        {extraLine && (
          <p className="text-[#FFFFFFCC] text-[18px] leading-[27.3px] font-poppins font-semibold mt-4 mb-6 text-center">
            {extraLine}
          </p>
        )}
      </Container>
    </section>
  );
};

export default CountUpComponent;
