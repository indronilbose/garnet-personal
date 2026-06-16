"use client";
import Image from "next/image";
import React from "react";
import Container from "../Container/Container";
import dynamic from "next/dynamic";

const Button = dynamic(()=>import("../Button/Button"),{ssr : false})

type Props = {
  bgImage: any;
  heading: string;
  description: string;
  btnLink: any;
  btnText: string;
  alt:string
};

const Jumbotron = ({
  bgImage,
  heading,
  description,
  btnLink,
  btnText,
  alt
}: Props) => {
  return (
    <section className="flex flex-col h-full relative mt-20">
      <div className="relative w-full h-[400px]">
        <Image
          src={bgImage}
          alt={alt}
          layout="fill"
          objectFit="cover"
          objectPosition="center"
          loading="lazy"
        />
      </div>
      <Container className="absolute inset-0 top-[18%] md:top-[30%] xl:top-1/4 flex flex-col items-center">
        <h2 className="text-paragraph text-center xl:text-3xl text-2xl leading-8 font-semibold">
          {heading}
        </h2>
        <p className="text-paragraph/60 text-center font-light text-lg xl:w-[600px] leading-6 py-2 mb-2">
          {description}
        </p>
        <div>
          <Button buttonText={btnText} link={btnLink} spanMargin="left-3" />
        </div>
      </Container>
    </section>
  );
};

export default Jumbotron;
