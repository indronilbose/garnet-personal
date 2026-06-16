"use client"
import React, { useState } from "react";
import Container from "../Container/Container";
import CarouselTabs from "../CarouselTab/CarouselTabs";
import BlogGridNewComponent from "./BlogGridNewComponent";
// Assuming this component displays the blog content

const tabHeadings = [
  { id: 1, title: "New Uploaded" },
  { id: 2, title: "Design" },
  { id: 3, title: "Product" },
  { id: 4, title: "Marketing" },
  { id: 5, title: "Development" },
  { id: 6, title: "Management" },
];

const TextSearchComponents = () => {

  const [selectedTab, setSelectedTab] = useState(tabHeadings[0].title);

  const renderContent = () => {
    return <BlogGridNewComponent category={selectedTab} />;
  };

  return (
    <section className="mt-20 md:mt-24 lg:mt-28 xl:mt-32">
      <Container>
        <div className="flex flex-col items-center justify-center gap-14 sm:gap-12 md:gap-10 lg:gap-8">
          <CarouselTabs
            tabHeadings={tabHeadings}
            setSelectedTab={setSelectedTab}
            selectedTab={selectedTab}
          />
          <div className="w-full max-w-screen-lg">
            <div>{renderContent()}</div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TextSearchComponents;
