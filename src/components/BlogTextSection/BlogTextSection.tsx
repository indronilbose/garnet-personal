"use client";

import React from "react";
import Container from "../Container/Container";
import { cn } from "@/lib/utils";

interface ContentSection {
  title: string;
  paragraphs: string[];
}

interface BlogTextSectionProps {
  sections: ContentSection[];
  isFirstSection?: boolean;
  pt?: boolean;
  pb?: boolean;
}

const BlogTextSection = ({ sections, isFirstSection = false, pt = true, pb = true }: BlogTextSectionProps) => {
  return (
    <section className={cn("bg-white relative z-10", isFirstSection && "lg:-mt-10")}>
      <Container withGrid pt={pt} pb={pb} className="bg-white">
        <div className="flex flex-col items-start px-5 md:px-20 max-w-[1241px] mx-auto">
          <div className="w-full max-w-[1041px] flex flex-col gap-20">
            {sections.map((section, sIndex) => (
              <div key={sIndex} className="flex flex-col items-start">
                <h2 className="text-[#040404] text-[40px] font-medium leading-none tracking-[-0.05em] capitalize mb-12">
                  {section.title}
                </h2>

                <div className="flex flex-col gap-6">
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="text-[#6F6F6F] text-[16px] font-normal leading-[26px] tracking-[-0.05em] capitalize"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BlogTextSection;
