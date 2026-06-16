"use client";
import React from "react";
import Image from "next/image";
import Container from "../Container/Container";
import { Link as ScrollLink } from "react-scroll";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

const ContactUsButton = dynamic(() => import("../Button/ContactUsButton"), { ssr: false })
const Button = dynamic(() => import("../Button/Button"), { ssr: false })
const ResponsiveButton = dynamic(() => import("../Button/ResponsiveButton"), { ssr: false })


type Props = {
  image: any;
  title: string;
  description: string;
  buttonText: any;
  link: any;
  margin: string;
  alt: string;

};

const AiBannerData = ({
  image,
  title,
  description,
  buttonText,
  link,
  margin,
  alt
}: Props) => {
  const usePathName = usePathname();

  return (
    <section>
      <div className="relative flex items-center justify-center overflow-hidden md:min-h-[600px] min-h-[370px] md:w-full">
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
        <Container className="absolute top-[15%] flex flex-col items-center justify-center gap-4 xl:gap-2 md:top-[25%]">
          <h1 className="text-2xl font-semibold w-[100%] text-center text-white md:text-5xl xl:w-[90%] md:w-[80%] md:leading-tight">
            {title}
          </h1>

          <p className="w-full text-sm text-paragraph/60 font-extralight tracking-wide md:text-[18px] text-center xl:w-[60%] hover:text-white transition-all duration-300 xl:leading-7">
            {description}
          </p>
          <div className="xl:mt-3">
            {usePathName === "/company/contact-us" ? (
              <ScrollLink to={link} smooth={true} duration={500}>
                <ContactUsButton buttonText={buttonText} spanMargin={margin} />
              </ScrollLink>
            ) : (
              <ResponsiveButton buttonText={buttonText} link={link} spanMargin={margin} />
            )}
          </div>
        </Container>
      </div>
    </section>
  );
};

export default AiBannerData;
