import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import Link from "next/link";

type Props = {
  serviceData: any[];
};

const ContentImageFlexSection = ({ serviceData }: Props) => {

  return (
    <section className="max-w-screen-2xl xl:max-w-screen-xl lg:max-w-screen-lg">
      {serviceData.map((data: any, index: any) =>
        index % 2 == 0 ? (
          <div key={index} className="xl:flex xl:items-center xl:justify-center xl:gap-6">
            <Container className="xl:w-1/2">
              <div className="w-full xl:pl-10 xl:flex xl:flex-col xl:items-start xl:justify-center xl:gap-6 ">
                <h1 className="text-white text-3xl">
                  {data?.attributes?.title}
                </h1>
                <p className="text-paragraph/60 hover:text-white transition-all duration-300">
                  {data?.attributes?.description}
                </p>
                <Link href="/">
                  <button className=" text-sm bg-btn-primary md:px-3 md:py-3.5 p-3 text-paragraph rounded md:w-[130px] md:mt-4 font-semibold">
                    {data?.attributes?.link}
                  </button>
                </Link>
              </div>
            </Container>
            <Image
              src={
                process.env.NEXT_PUBLIC_STRAPI_API_URL +
                data?.attributes?.image?.data?.attributes?.url
              }
              alt=""
              width={675}
              height={528}
            />
          </div>
        ) : (
          <div key={index} className="xl:flex xl:items-center xl:justify-center xl:gap-6">
            <Image
              src={
                process.env.NEXT_PUBLIC_STRAPI_API_URL +
                data?.attributes?.image?.data?.attributes?.url
              }
              alt=""
              width={675}
              height={528}
            />
            <Container className="xl:w-1/2">
              <div className="w-full xl:pl-10 xl:flex xl:flex-col xl:items-start xl:justify-center xl:gap-6 ">
                <h1 className="text-white text-3xl">
                  {data?.attributes?.title}
                </h1>
                <p className="text-paragraph/60 hover:text-white transition-all duration-300">
                  {data?.attributes?.description}
                </p>
                <Link href="/">
                  <button className=" text-sm bg-btn-primary md:px-3  md:py-3.5 p-3 text-paragraph rounded md:w-[130px] md:mt-4 font-semibold">
                    {data?.attributes?.link}
                  </button>
                </Link>
              </div>
            </Container>
          </div>
        )
      )}
    </section>
  );
};

export default ContentImageFlexSection;
