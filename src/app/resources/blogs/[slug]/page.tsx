import BlogFeatureCards from "@/components/BlogFeatureCards/BlogFeatureCards";
import BlogTextSection from "@/components/BlogTextSection/BlogTextSection";
import IndustryBanner from "@/components/IndustryBanner/IndustryBanner";
import IndustryCTA from "@/components/IndustryCTA/IndustryCTA";
import IndustrySolution from "@/components/IndustrySolution/IndustrySolution";
import { fetchBlogArticles, fetchBlogBySlug } from "@/services/blogs.service";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const articles = await fetchBlogArticles();
  return articles.map((article) => ({ slug: article.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return { title: "Blog Not Found | Garnet" };
  }

  return {
    title: `${blog.seo.title} | Garnet`,
    description: blog.seo.description,
  };
}

const BlogDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className="bg-white min-h-screen">
      <IndustryBanner
        image={blog.banner.image}
        title={blog.banner.title}
        description={blog.banner.description}
        link="#"
        alt={`${blog.banner.title} Banner`}
        metadata={blog.banner.metadata}
        titleWidth="498px"
        titleHeight="98px"
        descriptionWidth="703px"
        descriptionHeight="87px"
      />

      {blog.introduction && (
        <BlogTextSection
          sections={[blog.introduction]}
          isFirstSection={true}
        />
      )}

      {blog.pointSections.map((section, index) => (
        <BlogFeatureCards
          key={index}
          title={section.title}
          cards={section.cards}
          bgImage={section.hasBgImage}
        />
      ))}

      {blog.featureCards.length > 0 && (
        <IndustrySolution
          solutions={blog.featureCards}
          bgImage={true}
        />
      )}

      {blog.lastSections.length > 0 && (
        <BlogTextSection sections={blog.lastSections} />
      )}

      <IndustryCTA
        backgroundImage="/home/jumbotron.webp"
        title="Join the Conversation"
        subtitle="Follow Garnet for the latest insights on identity security, product updates, and industry trends."
        pt={true}
        pb={true}
      />
    </main>
  );
};

export default BlogDetailsPage;