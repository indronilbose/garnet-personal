"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { FooterColumn, GlobalData } from "@/types/global.types";



// ─── Social icon SVGs ─────────────────────────────────────────────────────
const InstagramIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="white"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const TwitterXIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="white"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.261 5.635 5.903-5.635zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="white"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// Social icon renderer
function SocialIcon({ platform }: { platform: string }) {
  if (platform === "instagram") return <InstagramIcon />;
  if (platform === "twitter") return <TwitterXIcon />;
  if (platform === "linkedin") return <LinkedInIcon />;
  return null;
}

// ─── Email validation ─────────────────────────────────────────────────────
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const PUBLIC_EMAIL_DOMAINS = [
  "gmail.com", "yahoo.com", "yahoo.co.in", "yahoo.co.uk",
  "hotmail.com", "hotmail.co.uk", "outlook.com", "aol.com",
  "icloud.com", "protonmail.com", "proton.me", "mail.com",
  "zoho.com", "yandex.com", "live.com", "msn.com", "me.com", "mac.com",
];

const validateEmail = (email: string) => {
  const trimmed = email.trim();
  if (!trimmed) return "Email is required.";
  if (!emailRegex.test(trimmed)) return "Please enter a valid email address.";

  const domain = trimmed.split("@")[1]?.toLowerCase();
  if (domain) {
    const isPublicDomain = PUBLIC_EMAIL_DOMAINS.some(
      (publicDomain) => domain === publicDomain || domain.endsWith(`.${publicDomain}`)
    );
    if (isPublicDomain) {
      return "Please provide a professional, organization-based email address.";
    }
  }
  return "";
};

// ─── Props ────────────────────────────────────────────────────────────────
interface FooterProps {
  logoUrl?: string;
  logoAlt?: string;
  columns?: FooterColumn[];
  copyright?: string;
  legalLinks?: { href: string; label: string }[];
  socialLinks?: GlobalData["footer"]["socialLinks"];
}

// ─── Footer ───────────────────────────────────────────────────────────────
const Footer = ({
  logoUrl,
  logoAlt = "Garnet logo",
  columns,
  copyright,
  legalLinks,
  socialLinks,
}: FooterProps) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Resolve data: dynamic only
  const footerColumns = columns ?? [];
  const footerLegalLinks = legalLinks ?? [];
  const footerSocialLinks = socialLinks ?? [];
  const footerCopyright = copyright || "Garnet All rights reserved.";
  const logoSrc = logoUrl ?? "";

  const handleSubscribe = async () => {
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      setStatus("error");
      return;
    }

    setError("");
    setIsLoading(true);
    setStatus("idle");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://cms-node-service.assimilate.co.in";
      const orgSlug = process.env.NEXT_PUBLIC_CMS_ORG_SLUG || "garnet";

      const response = await fetch(`${baseUrl}/api/v1/${orgSlug}/subscribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setMessage(data.message || "Thank you for subscribing!");
        setEmail("");
      } else {
        setError(data.message || "Subscription failed. Please try again.");
        setStatus("error");
      }
    } catch (err) {
      setError("Unable to connect. Please check your connection.");
      setStatus("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer
      className="w-full"
      style={{
        background: "radial-gradient(82.75% 47.93% at 50% -20%, #C01818 0%, #040404 100%)"
      }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-7 sm:px-10 lg:px-16 xl:px-20 pt-12 lg:pt-28 pb-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-8">

          <div className="flex flex-col gap-8 lg:gap-20 flex-shrink-0 lg:w-[180px] xl:w-[200px]">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 mb-0 lg:mb-14">
              {logoSrc && (
                <Image
                  src={logoSrc}
                  alt={logoAlt}
                  width={120}
                  height={43}
                  priority
                  unoptimized={!!logoUrl} // CMS URLs are external
                  className="h-auto w-[120px] object-contain"
                />
              )}
            </Link>

            <div className="flex items-center gap-x-0.5 mt-3">
              {footerSocialLinks.map((social) => {
                const isLinkedIn = social.platform === "linkedin";
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    aria-label={social.platform.charAt(0).toUpperCase() + social.platform.slice(1)}
                    target={isLinkedIn ? "_blank" : undefined}
                    rel={isLinkedIn ? "noopener noreferrer" : undefined}
                    className="w-8 h-8 flex items-center justify-center rounded-full transition-opacity hover:opacity-70"
                  >
                    <SocialIcon platform={social.platform} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8">
            {footerColumns.map((col) => (
              <div key={col.heading} className="flex flex-col gap-4">
                {/* Heading */}
                <h4
                  className="whitespace-nowrap align-middle"
                  style={{
                    color: "#F4F0FF",
                    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    lineHeight: "20px",
                    letterSpacing: "0%",
                    verticalAlign: "middle"
                  }}
                >
                  {col.heading}
                </h4>

                {col.links.length > 0 && (
                  <ul className="flex flex-col gap-4">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="hover:text-white transition-all duration-300 group/link flex items-center gap-0 hover:gap-2 align-middle"
                          style={{
                            color: "rgba(239,237,253,0.6)",
                            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                            fontSize: "14px",
                            fontWeight: 400,
                            lineHeight: "20px",
                            letterSpacing: "0%",
                            verticalAlign: "middle"
                          }}
                        >
                          <span className="w-0 h-[1px] bg-[#FB2A26] transition-all duration-300 group-hover/link:w-3" />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="w-full"
        style={{
          background: "rgba(255,255,255,0.04)",
          borderTop: "1px solid rgba(255,255,255,0.14)",
          borderBottom: "1px solid rgba(255,255,255,0.14)",
        }}
      >
        <div
          className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 py-7 min-h-[130px] sm:min-h-[100px]"
        >
          <div>
            <h3
              className="mb-1 bg-clip-text text-transparent align-middle"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "24px",
                fontWeight: 500,
                lineHeight: "32px",
                letterSpacing: "-0.03em",
                verticalAlign: "middle",
                backgroundImage:
                  "linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0.7) 100%)",
              }}
            >
              Join our newsletter
            </h3>
            <p
              className="align-middle"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "20px",
                letterSpacing: "-0.03em",
                verticalAlign: "middle",
                color: "rgba(239,237,253,0.7)",
              }}
            >
              Keep up to date with everything Garnet
            </p>
          </div>

          {/* Email + Button */}
          <div className="flex flex-col relative w-full sm:w-auto min-h-[60px] justify-start pt-1">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                id="footer-newsletter-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  const val = e.target.value;
                  setEmail(val);

                  const validationError = validateEmail(val);
                  setError(validationError);

                  if (status !== "idle") setStatus("idle");
                }}
                className={`bg-transparent outline-none px-3 text-white placeholder:text-white/40 flex-1 sm:flex-none ${error ? "border-[#FB2A26]" : ""}`}
                style={{
                  width: "100%",
                  maxWidth: "297px",
                  height: "39px",
                  border: error ? "1px solid #FB2A26" : "1px solid rgba(243,238,255,0.22)",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  letterSpacing: "-0.03em",
                }}
              />
              <button
                onClick={handleSubscribe}
                disabled={isLoading}
                className="flex-shrink-0 text-white transition-opacity hover:opacity-90 align-middle text-center disabled:opacity-50"
                style={{
                  width: "99px",
                  height: "39px",
                  background: "#FB2A26",
                  borderRadius: "8px",
                  fontFamily: "'Satoshi Variable', sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  lineHeight: "20px",
                  letterSpacing: "0%",
                  verticalAlign: "middle"
                }}
              >
                {isLoading ? "..." : "Subscribe"}
              </button>
            </div>
            {error && (
              <p
                className="text-[12px] text-[#FB2A26] absolute top-[48px] left-0 w-full max-w-[297px] sm:max-w-none"
                style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
              >
                {error}
              </p>
            )}
            {status === "success" && !error && (
              <p
                className="text-[12px] text-green-400 absolute top-[48px] left-0 w-full max-w-[297px] sm:max-w-none"
                style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
              >
                {message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 flex flex-col sm:flex-row items-center justify-between gap-3 py-5">
        <div className="flex items-center gap-4">
          {footerLegalLinks.map((link, idx) => (
            <React.Fragment key={link.href}>
              {idx > 0 && (
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "12px" }}>·</span>
              )}
              <Link
                href={link.href}
                className="hover:text-white transition-all duration-300 group/bottom flex items-center gap-0 hover:gap-1.5 align-middle"
                style={{
                  color: "rgba(239,237,253,0.6)",
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "20px",
                  letterSpacing: "0%",
                  verticalAlign: "middle"
                }}
              >
                <span className="w-0 h-[1px] bg-[#FB2A26] transition-all duration-300 group-hover/bottom:w-2" />
                {link.label}
              </Link>
            </React.Fragment>
          ))}
        </div>

        <p
          className="align-middle"
          style={{
            color: "rgba(239,237,253,0.6)",
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "0%",
            verticalAlign: "middle"
          }}
        >
          {footerCopyright}
        </p>
      </div>
    </footer>
  );
};

export default Footer;