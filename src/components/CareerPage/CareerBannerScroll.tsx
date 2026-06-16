"use client";

import IndustryBanner from "@/components/IndustryBanner/IndustryBanner";

const scrollToCareerForm = () => {
  const el = document.getElementById("career-form");
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 100;
  window.scrollTo({ top, behavior: "smooth" });
};

const CareerBannerScroll = () => (
  <IndustryBanner
    image="/about-us/banner-image.jpg"
    title="Careers at Garnet. Build the Future of Identity Security."
    description="Work On What Matters. Secure What's Next."
    description2="Join Garnet And Be Part Of A Team That's Redefining How Organizations Manage Identity, Access, And Security In A Cloud-First World."
    buttonText="Join Our Team"
    onButtonClick={scrollToCareerForm}
    alt="About Us Banner"
  />
);

export default CareerBannerScroll;
