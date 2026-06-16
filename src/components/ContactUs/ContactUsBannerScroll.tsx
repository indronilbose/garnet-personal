"use client";

import IndustryBanner from "@/components/IndustryBanner/IndustryBanner";

const scrollToContactForm = () => {
  const el = document.getElementById("contact-form");
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 120;
  window.scrollTo({ top, behavior: "smooth" });
};

const ContactUsBannerScroll = () => (
  <IndustryBanner
    image="/about-us/banner-image.jpg"
    title="Contact Garnet – Request a Demo Or Support"
    description="Secure Conversations Start Here"
    description2="Whether You're Strengthening Identity Security, Exploring Partnerships, Or Need Immediate Support, Our Team Is Ready To Help.Tell us a bit about your requirement, and we’ll connect you with the right expert."
    buttonText="Talk to an Expert"
    onButtonClick={scrollToContactForm}
    alt="Contact Us Banner"
  />
);

export default ContactUsBannerScroll;
