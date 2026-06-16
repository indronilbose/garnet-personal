"use client";

import IndustryBanner from "@/components/IndustryBanner/IndustryBanner";

const scrollToRequestDemoForm = () => {
  const el = document.getElementById("request-demo-form");
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 120;
  window.scrollTo({ top, behavior: "smooth" });
};

const RequestDemoBannerScroll = () => (
  <IndustryBanner
    image="/home/request-demo.jpg"
    title={
      (<>
        See Garnet In Action.<br /> Experience Identity Security That Works.
      </>) as any
    }
    description="Discover How Garnet Helps Organizations Secure Every Identity, Simplify Access, And Stay Compliant In A Cloud-First World."
    buttonText="Request Demo"
    onButtonClick={scrollToRequestDemoForm}
    alt="Request Demo Banner"
  />
);

export default RequestDemoBannerScroll;
