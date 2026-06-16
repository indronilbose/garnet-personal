"use client";
import React from "react";
import Image from "next/image";
import Container from "../Container/Container";
import { Link as ScrollLink } from "react-scroll";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

const ContactUsButton = dynamic(() => import("../Button/ContactUsButton"), {
  ssr: false,
});
const Button = dynamic(() => import("../Button/Button"), { ssr: false });

type Props = {
  image: any;
  title: string;
  description: string;
  buttonText: any;
  link: any;
  secondButtonText?: string;
  secondButtonLink?: string;
  margin: string;
  alt: string;
};

const PBanner = ({
  image,
  title,
  description,
  buttonText,
  link,
  secondButtonText,
  secondButtonLink,
  margin,
  alt,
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
            loading="lazy"
          />
        </div>

        <Container className="absolute top-[15%] flex flex-col items-center justify-center gap-4 xl:gap-2 md:top-[25%]">
          <h1 className="text-2xl font-semibold w-[100%] text-center text-white md:text-5xl xl:w-[90%] md:w-[80%] md:leading-tight">
            {title}
          </h1>

          <p className="w-full text-sm text-paragraph/60 font-extralight tracking-wide md:text-[18px] text-center xl:w-[70%] hover:text-white transition-all duration-300 xl:leading-7">
            {description}
          </p>

          <div className="flex gap-4 mt-3 items-center justify-center md:flex-row flex-col">
            {usePathName === "/company/contact-us" ? (
              <ScrollLink to={link} smooth={true} duration={500}>
                <ContactUsButton buttonText={buttonText} spanMargin={margin} />
              </ScrollLink>
            ) : (
              <Button buttonText={buttonText} link={link} spanMargin={margin} />
            )}

            {secondButtonText && (
              <Button
                buttonText={secondButtonText}
                link={secondButtonLink || "#"}
                spanMargin={margin}
                target={secondButtonLink?.endsWith(".pdf") ? "_blank" : undefined}
              />
            )}
          </div>
        </Container>
      </div>
    </section>
  );
};

export default PBanner;