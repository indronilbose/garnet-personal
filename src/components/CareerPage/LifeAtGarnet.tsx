"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/Container/Container";

interface LifeAtGarnetProps {
  title?: string;
  paragraphs?: (string | { text: string })[];
  image?: string;
}

const LifeAtGarnet = ({ title, paragraphs, image }: LifeAtGarnetProps) => {
  const displayTitle = title || "Life At Garnet";
  
  const displayParagraphs = paragraphs
    ? paragraphs.map((p) => (typeof p === "string" ? p : (p?.text || "")))
    : [
        "At Garnet, You Won't Just Be Building Products. You'll Be Solving Real-World Security Challenges That Impact Modern Enterprises At Scale. We're A Team Of Thinkers, Builders, And Problem-Solvers Who Believe In Ownership, Curiosity, And Continuous Learning.",
        "Our Culture Is Rooted In Trust And Autonomy. Whether You're Designing Seamless User Experiences Or Building Complex Identity Workflows, Your Work Directly Contributes To Making Digital Ecosystems Safer. We Value Diverse Perspectives, Encourage Experimentation, And Celebrate Progress, Big Or Small. Expect A Fast-Paced Environment Where Ideas Are Heard, Innovation Is Constant, And Growth Is Part Of The Journey."
      ];

  const displayImage = image || "/career/Career.svg";

  return (
    <section className="bg-white lg:-mt-10 relative z-10">
      <Container withGrid pb pt>
        <div className="flex flex-col gap-10 md:gap-14">

          <div className="w-full flex flex-col items-center">
            <h2 className="font-helvetica font-medium text-[40px] leading-none tracking-[-0.05em] capitalize text-[#040404] m-0 mb-8 w-full max-w-[1093px] text-left">
              {displayTitle}
            </h2>

            <div className="flex flex-col gap-5 w-full max-w-[1093px] min-h-[156px] justify-center">
              {displayParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="font-helvetica font-normal text-[16px] leading-[26px] tracking-[-0.05em] capitalize text-[#6F6F6F] m-0"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
      <div className="w-full">
        <div className="relative w-full overflow-hidden">
          <Image
            src={displayImage}
            alt="Life at Garnet office environment"
            width={1410}
            height={500}
            className="w-full h-auto object-cover block"
            priority={false}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default LifeAtGarnet;