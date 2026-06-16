"use client";
import Image from "next/image";
import React, { useEffect } from "react";
import Container from "../Container/Container";
import AOS from "aos";
import "aos/dist/aos.css";
import Button from "../Button/Button";
import { Link as ScrollLink } from "react-scroll";
import { usePathname } from "next/navigation";
import ContactUsButton from "../Button/ContactUsButton";

type Props = {
  image: any;
  title: string;
  description: string;
  buttonText: any;
  link: any;
  margin: string;
};

const Banner = ({
  image,
  title,
  description,
  buttonText,
  link,
  margin,
}: Props) => {
  const usePathName = usePathname();
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  return (
    <section>
      <div className="relative flex items-center justify-center overflow-hidden md:min-h-[600px] min-h-[370px] md:w-full">
        <Image
          src={image}
          alt={title}
          className="absolute inset-0 md:object-cover md:w-full w-full h-full"
          width={1200}
          height={700}
        />
        <Container className="absolute top-[15%] flex flex-col items-center justify-center gap-4 xl:gap-2 md:top-[25%]">
          <h1
            data-aos="fade-right"
            data-aos-duration="1000"
            className="text-2xl font-semibold w-[100%] text-center text-white md:text-5xl xl:w-[70%] md:w-[80%] md:leading-tight"
          >
            {title}
          </h1>

          <p
            data-aos="fade-right"
            data-aos-duration="1000"
            className="w-full text-sm text-paragraph/60 font-extralight tracking-wide md:text-[18px] text-center xl:w-[50%] hover:text-white transition-all duration-300 xl:leading-7"
          >
            {description}
          </p>
          <div
            data-aos="fade-right"
            data-aos-duration="1000"
            className="xl:mt-3"
          >
            {usePathName === "/company/contact-us" ? (
              <ScrollLink to={link} smooth={true} duration={500}>
                <ContactUsButton buttonText={buttonText} spanMargin={margin} />
              </ScrollLink>
            ) : (
              <Button buttonText={buttonText} link={link} spanMargin={margin} />
            )}
          </div>
        </Container>
      </div>
    </section>
  );
};

export default Banner;
