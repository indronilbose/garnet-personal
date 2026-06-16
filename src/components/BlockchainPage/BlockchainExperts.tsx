import React from "react";
import Container from "../Container/Container";

type Props = {};

const steps = [
  {
    number: "01",
    title: "Requirement Analysis",
    description:
      "We assess your business needs to identify the right blockchain architecture and consensus mechanism",
  },
  {
    number: "02",
    title: "Smart Contract Development",
    description:
      "Our experts design, code, and audit smart contracts to ensure security and accuracy on-chain",
  },
  {
    number: "03",
    title: "Blockchain Integration",
    description:
      "We seamlessly integrate blockchain solutions with your existing systems and third-party platforms",
  },
  {
    number: "04",
    title: "Testing & Deployment",
    description:
      "Rigorous testing across testnets before secure deployment to mainnet ensures a stable launch",
  },
];

const BlockchainExperts = (props: Props) => {
  return (
    <section className="bg-[#000715] py-16 xl:py-20">
      <Container>
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl xl:text-4xl font-bold text-white mb-4">
            Our Blockchain Delivery Process
          </h2>
          <p className="text-paragraph/70 text-base xl:text-lg font-light max-w-2xl mx-auto">
            We take a structured and transparent approach to ensure your
            blockchain projects are secure, scalable, and production-ready
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#0d1f4d] hover:bg-[#134CB3]/40 border border-[#1a3570] hover:border-[#1482FD]/50 rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 group"
            >
              {/* Step number */}
              <span className="text-4xl font-black text-[#1482FD]/30 group-hover:text-[#1482FD]/50 transition-colors">
                {step.number}
              </span>

              {/* Title */}
              <h3 className="text-white font-bold text-lg leading-snug">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-paragraph/70 text-sm font-light leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default BlockchainExperts;
