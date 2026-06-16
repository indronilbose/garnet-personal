import React from "react";
import BlogSection from "./BlogSection";
import Container from "../Container/Container";
import SectionHeading from "../HeadingComponent/SectionHeading";

interface Props {}

const BlogPage = (props: Props) => {
  return (
    <section className="mt-20">
      <Container>
        <SectionHeading
          heading="Blogs"
          desc="We deliver best Technology Solutions, Tailored for You"
          centerText={false}
        />
        <BlogSection />
      </Container>
    </section>
  );
};

export default BlogPage;
