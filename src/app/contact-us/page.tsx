import ContactForm from "@/components/ContactUs/ContactForm";
import { Metadata } from "next";
import IndustryCTA from "@/components/IndustryCTA/IndustryCTA";
import ContactUsBannerScroll from "@/components/ContactUs/ContactUsBannerScroll";

export const metadata: Metadata = {
  title: "Contact Garnet – Request a Demo or Support",
  description:
    "Connect with Garnet's identity security experts. Whether You're Strengthening Identity Security, Exploring Partnerships, Or Need Immediate Support, Our Team Is Ready To Help.",
  keywords: [
    "Contact Garnet",
    "Request a Demo",
    "Identity Security Support",
    "Garnet Contact",
    "Schedule a Demo",
  ],
  openGraph: {
    title: "Contact Garnet – Request a Demo or Support",
    description:
      "Secure conversations start here. Tell us about your requirement and we'll connect you with the right expert.",
    type: "website",
    locale: "en_IN",
    siteName: "Garnet",
  },
};

const ContactUsPage = () => {
  return (
    <main className="bg-white min-h-screen">
      <ContactUsBannerScroll />
      <ContactForm />
      <IndustryCTA
        backgroundImage="/home/jumbotron.webp"
        mobileBackgroundImage="/home/jumbotron.webp"
        title="Join The Conversation"
        subtitle="Follow Garnet For The Latest Insights On Identity Security, Product Updates, And Industry Trends."
        pt={false}
      />
    </main>
  );
};

export default ContactUsPage;