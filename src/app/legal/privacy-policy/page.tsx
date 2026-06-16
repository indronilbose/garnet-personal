import LegalBanner from "@/components/LegalBanner/LegalBanner";
import Container from "@/components/Container/Container";
import { Metadata } from "next";
import React from "react";
import Link from "next/link";
import TableOfContents from "@/components/TableOfContents/TableOfContents";

export const metadata: Metadata = {
  title: "Privacy Policy | Garnet — AI-Powered Identity Security Platform",
  description:
    "Garnet's Privacy Policy explains how we collect, use, protect, and share your personal data when you use the Identity Intelligence Platform.",
  keywords: [
    "Privacy Policy",
    "Identity Security",
    "Data Protection",
    "GDPR",
    "DPDPA",
    "CCPA",
    "Garnet Security",
  ],
  openGraph: {
    title: "Privacy Policy | Garnet — AI-Powered Identity Security Platform",
    description:
      "Learn how Garnet collects, uses, and protects your personal data across the Identity Intelligence Platform.",
    type: "website",
    locale: "en_IN",
    siteName: "Garnet Security",
    url: "https://garnet.security/legal/privacy-policy/",
  },
  alternates: {
    canonical: "https://garnet.security/legal/privacy-policy/",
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

/* ─── sidebar table‑of‑contents data ─── */
const tocItems = [
  { id: "p1", label: "1. About This Policy" },
  { id: "p2", label: "2. Who We Are" },
  { id: "p3", label: "3. Data We Collect" },
  { id: "p4", label: "4. How We Use Your Data" },
  { id: "p5", label: "5. Legal Basis for Processing" },
  { id: "p6", label: "6. Data Sharing" },
  { id: "p7", label: "7. International Transfers" },
  { id: "p8", label: "8. Data Retention" },
  { id: "p9", label: "9. Security Measures" },
  { id: "p10", label: "10. Cookies & Tracking" },
  { id: "p11", label: "11. Your Rights" },
  { id: "p12", label: "12. Children's Privacy" },
  { id: "p13", label: "13. Third-Party Links" },
  { id: "p14", label: "14. Changes to This Policy" },
  { id: "p15", label: "15. Contact & DPO" },
];

/* ─── commitment strip data ─── */
const commitments = [
  { icon: "🔒", title: "Data Minimisation", text: "We collect only what is strictly necessary to operate the Platform." },
  { icon: "🚫", title: "No Data Selling", text: "We never sell your personal data to third parties, full stop." },
  { icon: "✋", title: "Your Rights", text: "Access, correct, or delete your data at any time by contacting us." },
  { icon: "🌐", title: "Global Standards", text: "Compliant with GDPR, DPDPA 2023, and CCPA requirements." },
];

/* ─── your rights cards ─── */
const rightsCards = [
  { title: "Right of Access", text: "Request a copy of the personal data we hold about you and information on how it is used." },
  { title: "Right to Rectification", text: "Request correction of inaccurate or incomplete personal data without undue delay." },
  { title: "Right to Erasure", text: "Request deletion of your personal data where there is no compelling reason for continued processing." },
  { title: "Right to Restriction", text: "Request that we restrict processing of your data in certain circumstances." },
  { title: "Right to Portability", text: "Receive your personal data in a structured, commonly used, machine-readable format." },
  { title: "Right to Object", text: "Object to processing based on legitimate interests, including for direct marketing purposes." },
  { title: "Right to Withdraw Consent", text: "Withdraw any consent previously given at any time, without affecting prior lawful processing." },
  { title: "Right to Complain", text: "Lodge a complaint with the relevant supervisory authority in your jurisdiction." },
];

/* ─── reusable sub-components ─── */
const SectionNum = ({ num }: { num: string }) => (
  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary mb-2 block">
    {num}
  </span>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-helvetica font-medium text-[24px] md:text-[28px] lg:text-[32px] leading-tight tracking-[-0.03em] text-[#040404] mb-5">
    {children}
  </h2>
);

const SectionH3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-helvetica font-medium text-[16px] md:text-[18px] leading-tight tracking-[-0.03em] text-[#040404] mt-7 mb-3">
    {children}
  </h3>
);

const Para = ({ children }: { children: React.ReactNode }) => (
  <p className="font-helvetica font-normal text-[14px] md:text-[15px] leading-[24px] md:leading-[26px] tracking-[-0.02em] text-[#6F6F6F] mb-4">
    {children}
  </p>
);

const HighlightBox = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-[#FDF2F2] border-l-[3px] border-l-primary rounded-r-md px-5 py-4 my-5 text-[14px] md:text-[15px] leading-[24px] text-[#6F6F6F] font-helvetica">
    {children}
  </div>
);

const ContactLink = () => (
  <a href="mailto:sales@garnet.security" className="text-primary hover:underline">
    sales@garnet.security
  </a>
);

/* ─── simple table ─── */
const DataTable = ({ headers, rows }: { headers: string[]; rows: string[][] }) => (
  <div className="overflow-x-auto my-5">
    <table className="w-full border-collapse text-[13px] md:text-[14px] font-helvetica">
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th
              key={i}
              className="bg-[#FDF2F2] text-[#040404] font-semibold text-[11px] md:text-[12px] tracking-[0.06em] uppercase px-4 py-3 text-left border-b-2 border-b-[#F0D0D0]"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri}>
            {row.map((cell, ci) => (
              <td
                key={ci}
                className="px-4 py-3 text-[#6F6F6F] border-b border-border align-top leading-[1.5]"
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ─── page component ─── */
const PrivacyPolicyPage = () => {
  return (
    <main className="garnet-page">
      {/* ── Banner ── */}
      <LegalBanner
        image="/about-us/banner-image.jpg"
        title="Privacy Policy"
        effectiveDate="22 May 2026"
        lastRevised="22 May 2026"
        version="1.0"
        alt="Privacy Policy Banner"
      />

      {/* ── Commitment Strip ── */}
      <section className="bg-white border-b border-border relative z-10 lg:-mt-10">
        <Container withGrid>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-border">
            {commitments.map((c, i) => (
              <div key={i} className="bg-white p-5 md:p-6">
                <div className="w-9 h-9 rounded-full bg-[#FDF2F2] flex items-center justify-center text-[16px] mb-3">
                  {c.icon}
                </div>
                <h4 className="font-helvetica font-medium text-[13px] text-[#040404] mb-1">{c.title}</h4>
                <p className="font-helvetica font-normal text-[12px] md:text-[13px] text-[#6F6F6F] leading-[1.5]">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Body: Sidebar + Content ── */}
      <section className="bg-white pb-16 md:pb-24">
        <Container>
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 pt-10 md:pt-16">

            {/* ── Sidebar ── */}
            <TableOfContents
              items={tocItems}
              contactText="Privacy enquiries or data requests:"
            />

            {/* ── Content ── */}
            <div className="flex-1 min-w-0">

              {/* Section 1 */}
              <section id="p1" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="01" />
                <SectionTitle>About This Policy</SectionTitle>
                <Para>
                  This Privacy Policy (&ldquo;Policy&rdquo;) describes how Garnet Security Technologies Private Limited (&ldquo;Garnet&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) collects, uses, stores, shares, and protects personal data when you access or use Garnet&apos;s Identity Intelligence Platform, visit our website at garnet.security, or otherwise interact with us.
                </Para>
                <Para>
                  By using the Platform or our website, you acknowledge that you have read and understood this Policy. If you are using the Platform on behalf of an organisation, you represent that you are authorised to accept this Policy on its behalf.
                </Para>
                <HighlightBox>
                  <strong className="text-[#040404]">Our commitment:</strong> Identity security is our business. We hold ourselves to the same standards of data protection we help our customers enforce — least-privilege access, real-time risk monitoring, and zero tolerance for unauthorised disclosure.
                </HighlightBox>
              </section>

              {/* Section 2 */}
              <section id="p2" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="02" />
                <SectionTitle>Who We Are</SectionTitle>
                <Para>
                  Garnet Security Technologies Private Limited is the data controller for personal data collected through our website and marketing activities. For personal data processed as part of the Platform services, Garnet acts as a data processor on behalf of our enterprise customers, who are the data controllers.
                </Para>
                <Para>
                  <strong className="text-[#040404]">Registered contact:</strong><br />
                  Email: <ContactLink /><br />
                  Website: <a href="https://garnet.security" className="text-primary hover:underline">garnet.security</a>
                </Para>
              </section>

              {/* Section 3 */}
              <section id="p3" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="03" />
                <SectionTitle>Data We Collect</SectionTitle>

                <SectionH3>A. Data You Provide Directly</SectionH3>
                <DataTable
                  headers={["Category", "Examples", "When Collected"]}
                  rows={[
                    ["Account Information", "Name, email address, job title, company name, password hash", "Registration, account creation"],
                    ["Contact & Inquiry Data", "Name, email, phone number, message content", "Contact form, demo requests, sales enquiries"],
                    ["Payment Information", "Billing address, VAT/GST number (payment card data processed by our payment processor)", "Subscription purchase"],
                    ["Communications", "Support tickets, chat transcripts, survey responses", "Ongoing support interactions"],
                  ]}
                />

                <SectionH3>B. Data Collected Automatically</SectionH3>
                <DataTable
                  headers={["Category", "Examples", "Purpose"]}
                  rows={[
                    ["Usage Data", "Pages visited, features used, session duration, click patterns", "Platform improvement, security monitoring"],
                    ["Technical Data", "IP address, browser type, device type, operating system, time zone", "Security, fraud prevention, debugging"],
                    ["Log Data", "Access logs, API call logs, error logs", "Audit trail, incident investigation"],
                    ["Cookie Data", "Session cookies, analytics cookies, preference cookies", "See Section 10"],
                  ]}
                />

                <SectionH3>C. Customer Data (Enterprise Customers)</SectionH3>
                <Para>
                  When enterprise customers use the Platform to manage their identity environments, Garnet processes identity-related data on their behalf (e.g., user directory data, access logs, credential metadata). This data is governed by the applicable Data Processing Agreement and is processed solely per the customer&apos;s instructions.
                </Para>
              </section>

              {/* Section 4 */}
              <section id="p4" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="04" />
                <SectionTitle>How We Use Your Data</SectionTitle>
                <ul className="list-disc pl-5 space-y-2 text-[14px] md:text-[15px] leading-[24px] md:leading-[26px] tracking-[-0.02em] text-[#6F6F6F] font-helvetica mb-4">
                  <li><strong className="text-[#040404]">Platform delivery:</strong> To provision, operate, maintain, and improve the Identity Intelligence Platform and associated services.</li>
                  <li><strong className="text-[#040404]">Account management:</strong> To create and manage your account, authenticate your identity, and process transactions.</li>
                  <li><strong className="text-[#040404]">Customer support:</strong> To respond to enquiries, troubleshoot issues, and provide technical assistance.</li>
                  <li><strong className="text-[#040404]">Security &amp; fraud prevention:</strong> To detect, prevent, and investigate security incidents, unauthorised access, or fraudulent activity.</li>
                  <li><strong className="text-[#040404]">Communications:</strong> To send transactional emails (receipts, security alerts, product updates) and, with your consent, marketing communications.</li>
                  <li><strong className="text-[#040404]">Legal compliance:</strong> To comply with applicable laws, regulations, and court orders.</li>
                  <li><strong className="text-[#040404]">Analytics &amp; improvement:</strong> To understand usage patterns and improve Platform features and performance (using aggregated, de-identified data where possible).</li>
                  <li><strong className="text-[#040404]">Business operations:</strong> For billing, financial reporting, and legitimate business administration purposes.</li>
                </ul>
                <HighlightBox>
                  We will never use your data to build profiles for advertising purposes, and we will never sell your personal data to third parties.
                </HighlightBox>
              </section>

              {/* Section 5 */}
              <section id="p5" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="05" />
                <SectionTitle>Legal Basis for Processing</SectionTitle>
                <Para>
                  Where applicable data protection law (such as GDPR) requires a lawful basis for processing, we rely on the following:
                </Para>
                <DataTable
                  headers={["Processing Activity", "Legal Basis"]}
                  rows={[
                    ["Delivering the contracted Platform services", "Performance of a contract"],
                    ["Sending transactional communications", "Performance of a contract / Legitimate interests"],
                    ["Fraud prevention and security", "Legitimate interests / Legal obligation"],
                    ["Marketing communications (opt-in)", "Consent"],
                    ["Analytics and product improvement", "Legitimate interests"],
                    ["Legal compliance and regulatory obligations", "Legal obligation"],
                  ]}
                />
                <Para>
                  You may withdraw consent at any time where processing is based on consent, without affecting the lawfulness of processing before withdrawal.
                </Para>
              </section>

              {/* Section 6 */}
              <section id="p6" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="06" />
                <SectionTitle>Data Sharing</SectionTitle>
                <Para>We do not sell, rent, or trade personal data. We may share data only in the following circumstances:</Para>

                <SectionH3>Service Providers</SectionH3>
                <Para>
                  We engage vetted third-party service providers to support Platform operations, including cloud infrastructure providers, payment processors, email delivery services, and customer support tools. These providers are bound by data processing agreements and may only use personal data to provide services to us.
                </Para>

                <SectionH3>Professional Advisors</SectionH3>
                <Para>
                  We may share data with lawyers, accountants, auditors, and insurers on a need-to-know basis, subject to confidentiality obligations.
                </Para>

                <SectionH3>Legal Requirements</SectionH3>
                <Para>
                  We may disclose data if required by applicable law, regulation, legal process, or enforceable government request. Where legally permitted, we will notify you of such requests.
                </Para>

                <SectionH3>Business Transfers</SectionH3>
                <Para>
                  In the event of a merger, acquisition, or sale of substantially all assets, personal data may be transferred as part of that transaction. We will notify affected users and update this Policy accordingly.
                </Para>

                <SectionH3>With Your Consent</SectionH3>
                <Para>We may share data for any other purpose with your explicit prior consent.</Para>
              </section>

              {/* Section 7 */}
              <section id="p7" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="07" />
                <SectionTitle>International Data Transfers</SectionTitle>
                <Para>
                  Garnet primarily processes data within India. Where data is transferred to countries outside your jurisdiction (including outside the European Economic Area), we ensure appropriate safeguards are in place, such as:
                </Para>
                <ul className="list-disc pl-5 space-y-2 text-[14px] md:text-[15px] leading-[24px] md:leading-[26px] tracking-[-0.02em] text-[#6F6F6F] font-helvetica mb-4">
                  <li>Standard Contractual Clauses approved by the European Commission.</li>
                  <li>Adequacy decisions, where applicable.</li>
                  <li>Binding Corporate Rules or equivalent mechanisms recognised by applicable data protection authorities.</li>
                </ul>
                <Para>
                  You may request information about the specific safeguards applied to your data transfers by contacting us at <ContactLink />.
                </Para>
              </section>

              {/* Section 8 */}
              <section id="p8" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="08" />
                <SectionTitle>Data Retention</SectionTitle>
                <Para>
                  We retain personal data only for as long as necessary to fulfil the purposes for which it was collected, comply with legal obligations, resolve disputes, and enforce agreements.
                </Para>
                <DataTable
                  headers={["Data Type", "Retention Period"]}
                  rows={[
                    ["Account & profile data", "Duration of the account plus 3 years after closure"],
                    ["Platform usage logs", "12 months rolling"],
                    ["Security & audit logs", "5 years (or as required by regulation)"],
                    ["Financial records", "7 years (statutory accounting obligation)"],
                    ["Marketing preferences", "Until consent is withdrawn or 3 years of inactivity"],
                    ["Customer Data (enterprise)", "As specified in the Data Processing Agreement"],
                  ]}
                />
                <Para>
                  When data is no longer required, we securely delete or anonymise it in accordance with our data destruction procedures.
                </Para>
              </section>

              {/* Section 9 */}
              <section id="p9" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="09" />
                <SectionTitle>Security Measures</SectionTitle>
                <Para>
                  As an identity security company, data protection is foundational — not an afterthought. Our technical and organisational safeguards include:
                </Para>
                <ul className="list-disc pl-5 space-y-2 text-[14px] md:text-[15px] leading-[24px] md:leading-[26px] tracking-[-0.02em] text-[#6F6F6F] font-helvetica mb-4">
                  <li>End-to-end encryption for data in transit (TLS 1.2+) and at rest (AES-256).</li>
                  <li>Multi-factor authentication for all internal and customer-facing administrative access.</li>
                  <li>Role-based and attribute-based access controls aligned with the principle of least privilege.</li>
                  <li>Continuous security monitoring via our own Identity Threat Detection and Response (ITDR) module.</li>
                  <li>Regular third-party penetration testing and vulnerability assessments.</li>
                  <li>SOC 2 Type II-aligned controls and audit processes.</li>
                  <li>Documented incident response and breach notification procedures.</li>
                </ul>
                <Para>
                  No system is entirely immune to risk. If you become aware of a security vulnerability or incident affecting Garnet, please report it immediately to <ContactLink />.
                </Para>
              </section>

              {/* Section 10 */}
              <section id="p10" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="10" />
                <SectionTitle>Cookies &amp; Tracking Technologies</SectionTitle>
                <Para>
                  We use cookies and similar technologies on our website and Platform to enhance functionality, understand usage, and maintain security.
                </Para>
                <DataTable
                  headers={["Cookie Type", "Purpose", "Duration"]}
                  rows={[
                    ["Strictly Necessary", "Authentication, session management, security", "Session"],
                    ["Functional", "Language and preference settings", "1 year"],
                    ["Analytics", "Aggregate usage statistics (privacy-preserving, no cross-site tracking)", "13 months"],
                    ["Marketing", "Only with explicit consent; tracks campaign effectiveness", "90 days"],
                  ]}
                />
                <Para>
                  You can manage cookie preferences via our cookie banner or your browser settings. Disabling strictly necessary cookies may affect Platform functionality. We do not use third-party advertising cookies without your explicit consent.
                </Para>
              </section>

              {/* Section 11 */}
              <section id="p11" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="11" />
                <SectionTitle>Your Rights</SectionTitle>
                <Para>Depending on your jurisdiction, you may have the following rights regarding your personal data:</Para>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-5">
                  {rightsCards.map((card, i) => (
                    <div key={i} className="bg-white border border-border rounded-lg p-4 border-t-2 border-t-primary">
                      <h4 className="font-helvetica font-medium text-[13px] text-[#040404] mb-2">{card.title}</h4>
                      <p className="font-helvetica font-normal text-[12px] md:text-[13px] text-[#6F6F6F] leading-[1.55] m-0">{card.text}</p>
                    </div>
                  ))}
                </div>
                <Para>
                  To exercise any of these rights, contact us at <ContactLink />. We will respond within thirty (30) days. We may need to verify your identity before processing your request.
                </Para>
              </section>

              {/* Section 12 */}
              <section id="p12" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="12" />
                <SectionTitle>Children&apos;s Privacy</SectionTitle>
                <Para>
                  Garnet&apos;s Identity Intelligence Platform is designed exclusively for enterprise and professional use. We do not knowingly collect personal data from individuals under the age of 18. If you believe we have inadvertently collected data from a minor, please contact us immediately at <ContactLink /> and we will promptly delete such data.
                </Para>
              </section>

              {/* Section 13 */}
              <section id="p13" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="13" />
                <SectionTitle>Third-Party Links</SectionTitle>
                <Para>
                  Our website and Platform may contain links to third-party websites, integration partner portals, or documentation hosted by external providers. This Policy does not apply to those third-party sites. We encourage you to review the privacy policies of any third-party services you use in conjunction with the Garnet Platform.
                </Para>
              </section>

              {/* Section 14 */}
              <section id="p14" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="14" />
                <SectionTitle>Changes to This Policy</SectionTitle>
                <Para>
                  We may update this Policy periodically to reflect changes in our practices, technology, regulatory requirements, or for other operational reasons. We will notify you of material changes by email (to registered account holders) or via a prominent notice on the Platform at least thirty (30) days before the changes take effect.
                </Para>
                <Para>
                  The &ldquo;Last Revised&rdquo; date at the top of this page indicates when it was most recently updated. We encourage you to review this Policy periodically.
                </Para>
              </section>

              {/* Section 15 */}
              <section id="p15">
                <SectionNum num="15" />
                <SectionTitle>Contact &amp; Data Protection Officer</SectionTitle>
                <Para>
                  For all privacy-related enquiries, data subject rights requests, or to contact our Data Protection Officer, please reach out to:
                </Para>
                <HighlightBox>
                  <strong className="text-[#040404]">Privacy &amp; Data Protection</strong><br />
                  Garnet Security Technologies Private Limited<br />
                  Email: <ContactLink /><br />
                  Website: <a href="https://garnet.security" className="text-primary hover:underline">garnet.security</a>
                </HighlightBox>
                <Para>
                  We aim to acknowledge all privacy requests within 5 business days and resolve them within 30 days. For complex requests, we may extend this period by a further 60 days with notification.
                </Para>
                <Para>
                  If you are unsatisfied with our response, you have the right to lodge a complaint with the relevant data protection supervisory authority in your country of residence.
                </Para>
              </section>

            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default PrivacyPolicyPage;
