import React from "react";
import Container from "../Container/Container";

type Props = {};

const caseStudy = {
  badge: "CASE STUDY",
  title: "Real-World Asset Tokenization Platform",
  clientProfile: {
    name: "Real Estate Platform",
    category: "PropTech / FinTech",
  },
  assetClasses: ["Commercial", "Residential", "Funds / SPVs"],
  techStack: ["Solidity", "ERC-1400", "Polygon", "React / Node.js"],
  challenge:
    "A real estate investment firm wanted to tokenize commercial and residential properties to enable fractional ownership for global retail investors. They faced challenges with regulatory compliance across multiple jurisdictions, high entry barriers ($500K min), and illiquid secondary markets.",
  solution: [
    "Tokenized 12 commercial & residential properties into ERC-1400 security tokens.",
    "Implemented KYC/AML compliance layer with Chainalytics & geo-fencing.",
    "Deployed on Polygon for low-fee transactions with Ethereum-grade security.",
    "Built white-label investor portal with portfolio dashboard and document vault.",
    "Enabled fractional ownership, reducing minimum investment from $500 to $500K.",
    "Built secondary market engine for peer-to-peer compliant token trading.",
  ],
  metrics: [
    { value: "$47M+", label: "Assets Tokenized" },
    { value: "3,400+", label: "Global Investors" },
    { value: "99.9%", label: "Lower Entry Barrier" },
    { value: "2 Mins", label: "Settlement Time" },
  ],
};

const BlockchainCaseStudy = (props: Props) => {
  return (
    <section className="py-16 xl:py-20 bg-[#000715]">
      <Container>
        {/* Section Label */}
        <div className="mb-8">
          <span className="inline-block bg-orange-500/10 border border-orange-500/40 text-orange-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-sm">
            {caseStudy.badge}
          </span>
        </div>

        {/* Main Card */}
        <div className="border border-white/10 rounded-2xl overflow-hidden bg-[#05090f]">
          {/* Card Header */}
          <div className="p-6 xl:p-8 border-b border-white/10">
            <h2 className="text-2xl xl:text-3xl font-bold text-white">
              {caseStudy.title}
            </h2>
          </div>

          {/* Card Body – two column */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px]">
            {/* Left – Challenge & Solution */}
            <div className="p-6 xl:p-8 border-b xl:border-b-0 xl:border-r border-white/10 space-y-6">
              {/* Challenge */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-orange-400">⚠</span>
                  <h3 className="text-orange-400 font-bold text-sm uppercase tracking-widest">
                    The Challenge
                  </h3>
                </div>
                <p className="text-paragraph/70 text-sm font-light leading-relaxed">
                  {caseStudy.challenge}
                </p>
              </div>

              {/* Solution */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-orange-400">💡</span>
                  <h3 className="text-orange-400 font-bold text-sm uppercase tracking-widest">
                    The Solution
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {caseStudy.solution.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-orange-400 mt-1 flex-shrink-0">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <p className="text-paragraph/70 text-xs font-light leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right – Client Profile / Asset Classes / Tech Stack */}
            <div className="p-6 xl:p-8 space-y-6">
              {/* Client Profile */}
              <div>
                <h4 className="text-paragraph/40 text-xs uppercase tracking-widest font-semibold mb-3">
                  Client Profile
                </h4>
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg px-4 py-3">
                  <p className="text-white font-semibold text-sm">
                    {caseStudy.clientProfile.name}
                  </p>
                  <p className="text-orange-400 text-xs mt-0.5">
                    🏷 {caseStudy.clientProfile.category}
                  </p>
                </div>
              </div>

              {/* Asset Classes */}
              <div>
                <h4 className="text-paragraph/40 text-xs uppercase tracking-widest font-semibold mb-3">
                  Asset Classes
                </h4>
                <div className="space-y-2">
                  {caseStudy.assetClasses.map((asset, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-paragraph/70"
                    >
                      <span className="w-5 h-5 rounded bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                      </span>
                      {asset}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-paragraph/40 text-xs uppercase tracking-widest font-semibold mb-3">
                  Tech Stack
                </h4>
                <div className="space-y-2">
                  {caseStudy.techStack.map((tech, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-paragraph/70"
                    >
                      <span className="w-5 h-5 rounded bg-[#1482FD]/10 border border-[#1482FD]/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-[#1482FD]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                      </span>
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Bar */}
          <div className="grid grid-cols-2 xl:grid-cols-4 border-t border-white/10">
            {caseStudy.metrics.map((metric, idx) => (
              <div
                key={idx}
                className={`px-6 py-5 flex flex-col items-center justify-center text-center border-orange-500/30 border ${idx < caseStudy.metrics.length - 1 ? "xl:border-r xl:border-b-0 border-b" : ""
                  } bg-orange-500/5 hover:bg-orange-500/10 transition-colors duration-200`}
              >
                <span className="text-2xl font-black text-white">
                  {metric.value}
                </span>
                <span className="text-xs text-paragraph/50 mt-1 font-light">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BlockchainCaseStudy;
