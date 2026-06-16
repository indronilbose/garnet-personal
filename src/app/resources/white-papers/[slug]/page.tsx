import { notFound } from "next/navigation";
import { Suspense } from "react";
import IndustryBanner from "@/components/IndustryBanner/IndustryBanner";
import IndustryCTA from "@/components/IndustryCTA/IndustryCTA";
import WhitePaperFormSection from "@/components/WhitePaperFormSection/WhitePaperFormSection";
import {
  fetchWhitepapers,
  fetchWhitepaperBySlug,
} from "@/services/whitepaper.service";

export const revalidate = 60;

export async function generateStaticParams() {
  const whitepapers = await fetchWhitepapers();
  return whitepapers.map((wp) => ({ slug: wp.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const whitepaper = await fetchWhitepaperBySlug(slug);

  if (!whitepaper) {
    return { title: "White Paper Not Found | Garnet" };
  }

  return {
    title: `${whitepaper.seo.title} | Garnet`,
    description: whitepaper.seo.description,
  };
}

const WhitePaperDetailPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const whitepaper = await fetchWhitepaperBySlug(slug);

  if (!whitepaper) {
    notFound();
  }

  return (
    <main className="bg-white min-h-screen">
      <IndustryBanner
        image={whitepaper.bannerImage || "/about-us/banner-image.jpg"}
        title={whitepaper.title}
        description={whitepaper.description}
        buttonText="Download Whitepaper"
        link="#whitepaper-form"
        alt={`${whitepaper.title} Banner`}
      />

      <Suspense
        fallback={<div className="p-20 text-center">Loading form...</div>}
      >
        <WhitePaperFormSection
          pdfUrl={whitepaper.pdfUrl}
          whitepaperTitle={whitepaper.title}
        />
      </Suspense>

      <IndustryCTA
        backgroundImage="/home/jumbotron.webp"
        title="Join the Conversation"
        subtitle="Follow Garnet For The Latest Insights On Identity Security, Product Updates, And Industry Trends."
        pt={true}
      />
    </main>
  );
};

export default WhitePaperDetailPage;
