import { Metadata } from "next";
import RequestDemoForm from "@/components/RequestDemo/RequestDemoForm";
import IndustryCTA from "@/components/IndustryCTA/IndustryCTA";
import RequestDemoBannerScroll from "@/components/RequestDemo/RequestDemoBannerScroll";

export const metadata: Metadata = {
  title: "Request a Demo | Garnet — Identity Security Platform",
  description:
    "See Garnet in action. Schedule a personalized demo to discover how Garnet helps organizations secure every identity, simplify access, and stay compliant.",
  keywords: [
    "Request Demo",
    "Identity Security Demo",
    "Garnet Demo",
    "IAM Demo",
    "Identity Governance",
    "Access Management",
    "Garnet Platform",
  ],
  openGraph: {
    title: "Request a Demo | Garnet — Identity Security Platform",
    description:
      "See Garnet in action. Schedule a personalized demo to discover how Garnet helps organizations secure every identity, simplify access, and stay compliant.",
    type: "website",
    locale: "en_IN",
    siteName: "Garnet",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
};

const RequestDemoPage = () => {
  return (
    <main className="garnet-page">
      <RequestDemoBannerScroll />
      <RequestDemoForm />
      <IndustryCTA
        backgroundImage="/home/jumbotron.webp"
        mobileBackgroundImage="/home/jumbotron.webp"
        title="In the Spotlight"
        subtitle="As We Begin Our Journey, We Look Forward To Sharing Milestones, Announcements, And Media Features Here."
        pt={false}
      />
    </main>
  );
};

export default RequestDemoPage;