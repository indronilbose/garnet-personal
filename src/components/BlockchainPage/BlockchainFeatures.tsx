import React from "react";
import Container from "../Container/Container";

type Props = {};

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    iconBg: "bg-cyan-500/20 border border-cyan-500/40",
    iconColor: "text-cyan-400",
    borderColor: "border-cyan-500/40 hover:border-cyan-400",
    title: "End-to-End Ownership",
    description:
      "From architecture design to post-launch monitoring — we own the full engineering lifecycle so you don't have to manage multiple vendors.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    iconBg: "bg-purple-500/20 border border-purple-500/40",
    iconColor: "text-purple-400",
    borderColor: "border-purple-500/40 hover:border-purple-400",
    title: "Multi-Chain Expertise",
    description:
      "Chain-agnostic stack: EVM, Cosmos SDK, Solana, Substrate, Polygon, Arbitrum, zkSync. We build where your users are.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    iconBg: "bg-green-500/20 border border-green-500/40",
    iconColor: "text-green-400",
    borderColor: "border-green-500/40 hover:border-green-400",
    title: "Security-First Engineering",
    description:
      "Internal audits, automated vulnerability scanning (Slither, Mythril), penetration testing, and banking-grade key management on every project.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    iconBg: "bg-orange-500/20 border border-orange-500/40",
    iconColor: "text-orange-400",
    borderColor: "border-orange-500/40 hover:border-orange-400",
    title: "Enterprise-Ready",
    description:
      "Engineered for scale, regulatory compliance, and legacy system integration. We speak the language of both CTOs and compliance officers.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    iconBg: "bg-pink-500/20 border border-pink-500/40",
    iconColor: "text-pink-400",
    borderColor: "border-pink-500/40 hover:border-pink-400",
    title: "Agile Delivery",
    description:
      "Transparent, sprint-based delivery with bi-weekly demoable builds and full GitHub visibility. No black-box development.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    iconBg: "bg-teal-500/20 border border-teal-500/40",
    iconColor: "text-teal-400",
    borderColor: "border-teal-500/40 hover:border-teal-400",
    title: "Strategic Advisory",
    description:
      "Tokenomics design, product-market fit analysis, go-to-market strategy, and investor preparation — we are your technical co-founder.",
  },
];

const BlockchainFeatures = (props: Props) => {
  return (
    <section className="bg-[#05090f] py-16 xl:py-20">
      <Container>
        {/* Heading */}
        <div className="text-center mb-12">
          {/* <span className="inline-block bg-orange-500/10 border border-orange-500/40 text-orange-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-sm mb-4">
            Case Study
          </span> */}
          <h2 className="text-3xl xl:text-4xl font-bold text-white">
            Why Partner With Assimilate Technologies?
          </h2>
        </div>

        {/* 2×3 Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`bg-[#080f1f] border ${feature.borderColor} rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:bg-[#0d1a35] group`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center ${feature.iconColor} flex-shrink-0`}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-white font-bold text-base leading-snug">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-paragraph/70 text-sm font-light leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default BlockchainFeatures;
