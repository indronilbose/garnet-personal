import { Metadata } from "next";
import ComplianceHeroSection from "@/components/Compliances/ComplianceHeroSection";
import ComplianceCardGrid from "@/components/Compliances/ComplianceCardGrid";
import ComplianceSolutionList from "@/components/Compliances/ComplianceSolutionList";
import ComplianceArticleGrid from "@/components/Compliances/ComplianceArticleGrid";
import ComplianceCTA from "@/components/Compliances/ComplianceCTA";

export const metadata: Metadata = {
  title: "Garnet DORA | Identity Security for DORA Compliance — EU Financial Entities",
  description:
    "Garnet's Identity Intelligence Platform helps EU financial institutions meet DORA's stringent ICT risk, privileged access, incident reporting, and third-party risk obligations. Book a DORA Readiness Session today.",
  keywords: [
    "DORA Compliance",
    "Digital Operational Resilience Act",
    "Identity Security DORA",
    "Garnet DORA",
    "EU Financial Services Identity",
    "Privileged Access DORA",
    "ICT Risk Management",
    "DORA PAM",
    "DORA MFA",
    "DORA ITDR",
    "Third-Party ICT Risk",
    "Identity Governance DORA",
  ],
  openGraph: {
    title: "Garnet DORA | Identity Security for DORA Compliance",
    description:
      "Meet DORA's ICT security obligations with Garnet's converged identity platform — PAM, MFA, ITDR, IGA, and Secrets Management mapped to every key article.",
    type: "website",
    locale: "en_IE",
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
  alternates: {
    canonical: "https://garnet.security/compliances/garnet-dora/",
  },
};

const GarnetDoraPage = () => {
  const articleRows = [
    {
      num: "9",
      label: "ICT Security — Access Controls",
      desc: "Identity authentication & privileged access governance",
      tag: "PAM · MFA",
    },
    {
      num: "10",
      label: "ICT Security — Detection",
      desc: "Anomaly detection & identity threat monitoring",
      tag: "ITDR",
    },
    {
      num: "17",
      label: "ICT Incident Classification",
      desc: "Identity-layer incident response & audit trails",
      tag: "ITDR · IGA",
    },
    {
      num: "28–30",
      label: "Third-Party ICT Risk",
      desc: "Vendor access governance & sub-processor controls",
      tag: "PAM · Secrets",
    },
  ];

  const gapCards = [
    {
      icon: "🔐",
      title: "Uncontrolled Privileged Access",
      body: "Standing admin rights and shared credentials across critical ICT systems conflict with Article 9's requirements for access control — creating both audit risk and breach exposure.",
    },
    {
      icon: "📡",
      title: "Detection Gaps in the Identity Layer",
      body: "Article 10 requires continuous monitoring of ICT systems. Endpoint and network tools alone cannot surface credential misuse, lateral movement via legitimate accounts, or insider privilege abuse.",
    },
    {
      icon: "🏢",
      title: "Third-Party Access Without Oversight",
      body: "Articles 28–30 require detailed ICT third-party risk management. Vendor and sub-processor access to critical systems is often ungoverned and unaudited — a direct compliance gap.",
    },
    {
      icon: "📋",
      title: "Fragmented Audit Evidence",
      body: "Demonstrating Article 17 compliance requires coherent incident records and access logs across all ICT systems. Siloed tools produce incomplete evidence that cannot support regulatory review.",
    },
  ];

  const solutions = [
    {
      title: "Privileged Access Management — Addressing Article 9",
      desc: "Just-in-time access, credential vaulting, and full session recording help eliminate standing privilege and support audit-ready evidence of access control enforcement across critical ICT infrastructure.",
      linkText: "Explore PAM →",
      linkHref: "https://garnet.security/products/pam/",
    },
    {
      title: "Adaptive MFA — Strengthening Authentication Controls",
      desc: "Risk-based, context-aware multi-factor authentication can be extended across legacy and modern systems — helping organisations enforce consistent authentication policies as required under Article 9.",
      linkText: "Explore MFA →",
      linkHref: "https://garnet.security/products/mfa/",
    },
    {
      title: "Identity Threat Detection & Response — Supporting Article 10",
      desc: "Behavioural analytics and real-time anomaly detection surface identity-layer threats that network and endpoint tools miss — feeding continuous monitoring evidence for DORA's ICT security requirements.",
      linkText: "Explore ITDR →",
      linkHref: "https://garnet.security/products/itdr-ispm/",
    },
    {
      title: "IGA — Third-Party Access Governance for Articles 28–30",
      desc: "Automated access lifecycle management for vendors and sub-processors — with role-based controls, time-limited access grants, and complete provisioning audit trails to support third-party ICT risk documentation.",
      linkText: "Explore IGA →",
      linkHref: "https://garnet.security/products/iga/",
    },
    {
      title: "Secrets & Non-Human Identity Management",
      desc: "Centralised vaulting and automated rotation for API keys, service account credentials, and machine identities — supporting secure ICT operations across pipelines, cloud environments, and application layers.",
      linkText: "Explore Secrets →",
      linkHref: "https://garnet.security/products/secret-management/",
    },
  ];

  const articles = [
    {
      num: "Art. 9",
      title: "Access Control & Authentication",
      desc: "Least-privilege enforcement, JIT access, adaptive MFA across ICT systems",
      pills: ["PAM", "MFA", "IAM"],
    },
    {
      num: "Art. 10",
      title: "Detection & Monitoring",
      desc: "Continuous identity threat detection, behavioural anomaly alerting, real-time risk scoring",
      pills: ["ITDR", "IAM"],
    },
    {
      num: "Art. 17",
      title: "Incident Classification",
      desc: "Identity-layer incident records, response playbooks, and structured audit trails",
      pills: ["ITDR", "IGA"],
    },
    {
      num: "Art. 28–30",
      title: "Third-Party ICT Risk",
      desc: "Vendor access governance, sub-processor audit trails, time-limited access grants",
      pills: ["PAM", "IGA", "Secrets"],
    },
  ];

  const riskCards = [
    {
      icon: "01",
      title: "Mandatory ICT Risk Framework",
      body: "Financial entities are required to implement and maintain a comprehensive ICT risk management framework under Article 6. Identity and access controls form a core component of this obligation.",
      tag: "Banks · Insurers · Investment Firms",
    },
    {
      icon: "02",
      title: "Third-Party Concentration Risk",
      body: "DORA's third-party provisions (Articles 28–30) require documented oversight of all ICT providers — including identity and access pathways into critical systems.",
      tag: "Vendor Risk · Sub-Processors",
    },
    {
      icon: "03",
      title: "Regulatory Scrutiny & Supervisory Powers",
      body: "National competent authorities have expanded supervisory powers under DORA. Demonstrable, evidence-backed identity controls support audit readiness and reduce regulatory exposure.",
      tag: "All In-Scope Entities",
    },
  ];

  return (
    <main className="garnet-page">

      {/* ── 1. HERO ────────────────────────────────────────────────────────── */}
      <ComplianceHeroSection
        badge="EU Regulation · DORA"
        titleBefore="Identity Security to Support"
        titleHighlight="DORA Compliance"
        titleAfter="for Financial Entities"
        subtitle="The Digital Operational Resilience Act places stringent requirements on identity controls, privileged access, and third-party risk. Garnet's Identity Intelligence Platform is designed to help EU financial entities strengthen their identity security posture across key DORA obligations."
        primaryBtnText="Book a DORA Readiness Session"
        primaryBtnLink="https://garnet.security/request-demo/"
        secondaryBtnText="Download DORA Alignment Guide"
        secondaryBtnLink="#"
        cardTitle="DORA Article Coverage Areas"
        articleRows={articleRows}
      />

      {/* ── 2. CHALLENGES ──────────────────────────────────────────────────── */}
      <ComplianceCardGrid
        theme="light"
        columns={2}
        sectionLabel="The Compliance Gap"
        title="Where Financial Entities Struggle with DORA's Identity Requirements"
        intro="DORA's ICT risk framework places identity controls at the centre of operational resilience. Most institutions discover that their existing IAM tools were not designed to meet the depth of access governance, detection, and third-party oversight that DORA now requires."
        cards={gapCards}
      />

      {/* ── 3. SOLUTION LIST ───────────────────────────────────────────────── */}
      <ComplianceSolutionList
        sectionLabel="How Garnet Helps"
        title="Designed to Support DORA's ICT Identity Obligations"
        intro="Garnet's Identity Intelligence Platform brings together PAM, IGA, ITDR, and Secrets Management in a unified control layer — giving financial entities the visibility, governance, and evidence generation that DORA's framework requires."
        solutions={solutions}
      />

      {/* ── 4. ARTICLE COVERAGE ────────────────────────────────────────────── */}
      <ComplianceArticleGrid
        sectionLabel="Regulation Mapping"
        title="DORA Articles Garnet Is Designed to Support"
        intro="Garnet maps its identity security capabilities to the following DORA articles as part of a broader ICT risk management programme."
        articles={articles}
      />

      {/* ── 5. RISK CONTEXT (reuses ComplianceCardGrid, light theme) ────────── */}
      <ComplianceCardGrid
        theme="light"
        columns={3}
        sectionLabel="Compliance & Risk"
        title="What DORA Means for Financial Entities"
        intro="DORA applies to more than 22,000 financial entities and ICT third-party service providers across the EU. The identity security implications are significant."
        cards={riskCards}
      />

      {/* ── 6. CTA ─────────────────────────────────────────────────────────── */}
      <ComplianceCTA
        title="Assess Your DORA Identity Security Readiness"
        subtitle="Garnet's team will review your current identity controls against DORA's key ICT obligations and identify where our platform can help strengthen your posture."
        btnText="Book a Readiness Workshop"
        btnHref="https://garnet.security/request-demo/"
      />

    </main>
  );
};

export default GarnetDoraPage;