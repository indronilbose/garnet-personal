import Image from "next/image";
import React from "react";
import Container from "../Container/Container";
import Button from "../Button/Button";

type Props = {
  banner: any;
};

const HeroBanner = ({ banner }: Props) => {
  return (
    <div
      key={banner.id}
      className="relative flex items-center justify-center overflow-hidden md:min-h-[600px] min-h-[365px] w-full"
    >
      <div className="absolute inset-0">
        <Image
          src={banner.bgImage}
          alt={banner.alt}
          layout="fill"
          objectFit="cover"
          objectPosition="center"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 100vw"
          priority
          quality={75}
        />
      </div>
      <Container className="absolute top-[20%] flex flex-col items-center justify-center gap-1 md:top-[25%]">
        <h1 className="text-2xl font-semibold w-[100%] text-center text-white md:text-5xl md:w-[80%] md:leading-tight">
          {banner.heading}
        </h1>

        <p className="text-paragraph/60 tracking-wide md:text-[18px] text-center">
          {banner.para}
        </p>

        <Button
          buttonText="Ask Us How"
          link="/company/contact-us"
          spanMargin="left-6"
          className="mt-3"
        />
      </Container>
    </div>
  );
};

export default HeroBanner;
