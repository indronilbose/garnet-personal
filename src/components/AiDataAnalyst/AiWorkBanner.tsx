"use client";
import React from "react";
import Image from "next/image";
import Container from "../Container/Container";
import { usePathname } from "next/navigation";

type Props = {
  image: any;
  title: string;
  description: string;
  buttonText: any;
  link: any;
  margin: string;
  alt: string;

};

const AiWorkBanner = ({
  image,
  title,
  alt
}: Props) => {
  const usePathName = usePathname();

  return (
    <section>
      <div className="relative flex flex-col items-center justify-center overflow-hidden md:min-h-[200px] min-h-[150px] md:w-full">
        <h1 className="text-white text-3xl md:text-4xl font-bold text-center mb-4">
          {title}
        </h1>
        <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
      </div>
      <Container >
        <div className="relative flex items-center justify-center overflow-hidden md:min-h-[780px] min-h-[370px] md:w-full">
          <div className="absolute inset-0">
            <Image
              src={image}
              alt={alt}
              layout="fill"
              objectFit="cover"
              objectPosition="center"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1200px"
              quality={75}
              priority
            />
          </div>

        </div>
      </Container>
    </section>
  );
};

export default AiWorkBanner;
