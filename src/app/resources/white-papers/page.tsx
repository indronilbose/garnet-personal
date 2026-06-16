import IndustryBanner from "@/components/IndustryBanner/IndustryBanner";
import Container from "@/components/Container/Container";
import IndustryCTA from "@/components/IndustryCTA/IndustryCTA";
import IndustryInsights from "@/components/IndustryInsights/IndustryInsights";
import { fetchWhitepapers } from "@/services/whitepaper.service";

export const revalidate = 60;

export const metadata = {
  title: "White Papers | Garnet",
  description:
    "Explore Garnet's white papers on unified identity platforms and security.",
};

const WhitePapersPage = async () => {
  const whitepapers = await fetchWhitepapers();

  return (
    <main className="bg-white min-h-screen">
      <IndustryBanner
        image="/about-us/banner-image.jpg"
        title="The Unified Identity Platform: From Fragmentation to Control"
        description2="Discover How A Unified Approach To Identity Can Revolutionize Your Security, Streamline Operations, And Ensure Robust Access Control Across Your Entire Organization."
        buttonText="Download Whitepaper"
        link="#"
        alt="White Paper Banner"
        hideButton={true}
      />
      <section className="bg-white lg:-mt-10 relative z-10">
        <Container withGrid noPadding>
          <IndustryInsights
            title="White Papers"
            articles={whitepapers}
            pt={false}
            pb={false}
            hideViewMore={true}
          />
        </Container>
      </section>
      <IndustryCTA
        backgroundImage="/home/jumbotron.webp"
        title="Join the Conversation"
        subtitle="Follow Garnet For The Latest Insights On Identity Security, Product Updates, And Industry Trends."
        pt={true}
        pb={true}
      />
    </main>
  );
};

export default WhitePapersPage;
