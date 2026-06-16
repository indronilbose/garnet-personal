import LegalBanner from "@/components/LegalBanner/LegalBanner";
import Container from "@/components/Container/Container";
import { Metadata } from "next";
import React from "react";
import TableOfContents from "@/components/TableOfContents/TableOfContents";

export const metadata: Metadata = {
  title: "Terms & Conditions | Garnet — Identity Intelligence Platform",
  description:
    "Terms and Conditions governing use of Garnet's Identity Intelligence Platform and associated services.",
  keywords: [
    "Terms and Conditions",
    "Identity Security",
    "Garnet Security",
    "Platform Terms",
    "Legal",
  ],
  openGraph: {
    title: "Terms & Conditions | Garnet — Identity Intelligence Platform",
    description:
      "Terms and Conditions governing use of Garnet's Identity Intelligence Platform and associated services.",
    type: "website",
    locale: "en_IN",
    siteName: "Garnet Security",
    url: "https://garnet.security/legal/terms/",
  },
  alternates: {
    canonical: "https://garnet.security/legal/terms/",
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
  { id: "s1", label: "1. Acceptance of Terms" },
  { id: "s2", label: "2. Definitions" },
  { id: "s3", label: "3. Platform Access & Accounts" },
  { id: "s4", label: "4. Permitted Use & Restrictions" },
  { id: "s5", label: "5. Subscription & Payment" },
  { id: "s6", label: "6. Intellectual Property" },
  { id: "s7", label: "7. Data & Privacy" },
  { id: "s8", label: "8. Confidentiality" },
  { id: "s9", label: "9. Security Obligations" },
  { id: "s10", label: "10. Warranties & Disclaimers" },
  { id: "s11", label: "11. Limitation of Liability" },
  { id: "s12", label: "12. Indemnification" },
  { id: "s13", label: "13. Term & Termination" },
  { id: "s14", label: "14. Governing Law" },
  { id: "s15", label: "15. Changes to Terms" },
  { id: "s16", label: "16. Contact" },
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

/* ─── page component ─── */
const TermsConditionsPage = () => {
  return (
    <main className="garnet-page">
      {/* ── Banner ── */}
      <LegalBanner
        image="/about-us/banner-image.jpg"
        title="Terms & Conditions"
        effectiveDate="22 May 2026"
        lastRevised="22 May 2026"
        version="1.0"
        alt="Terms & Conditions Banner"
      />

      {/* ── Body: Sidebar + Content ── */}
      <section className="bg-white pb-16 md:pb-24 relative z-10 lg:-mt-10">
        <Container>
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 pt-10 md:pt-16">

            {/* ── Sidebar ── */}
            <TableOfContents
              items={tocItems}
              contactText="Questions about these terms?"
            />

            {/* ── Content ── */}
            <div className="flex-1 min-w-0">

              {/* Section 1 */}
              <section id="s1" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="01" />
                <SectionTitle>Acceptance of Terms</SectionTitle>
                <Para>
                  These Terms and Conditions (&ldquo;Terms&rdquo;) constitute a legally binding agreement between you or the organisation you represent (&ldquo;Customer&rdquo;, &ldquo;you&rdquo;) and Garnet Security Technologies Private Limited (&ldquo;Garnet&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) governing your access to and use of Garnet&apos;s Identity Intelligence Platform, including all associated modules, APIs, documentation, and support services (collectively, the &ldquo;Platform&rdquo;).
                </Para>
                <Para>
                  By accessing the Platform, creating an account, clicking &ldquo;I agree&rdquo;, or executing an Order Form that references these Terms, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy, which is incorporated herein by reference.
                </Para>
                <HighlightBox>
                  <strong className="text-[#040404]">If you do not agree to these Terms, you must not access or use the Platform.</strong> If you are accepting on behalf of an organisation, you represent that you have the authority to bind that organisation to these Terms.
                </HighlightBox>
              </section>

              {/* Section 2 */}
              <section id="s2" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="02" />
                <SectionTitle>Definitions</SectionTitle>
                <ul className="list-disc pl-5 space-y-2 text-[14px] md:text-[15px] leading-[24px] md:leading-[26px] tracking-[-0.02em] text-[#6F6F6F] font-helvetica mb-4">
                  <li><strong className="text-[#040404]">&ldquo;Platform&rdquo;</strong> means Garnet&apos;s Identity Intelligence Platform, including its IAM, IGA, PAM, Secrets Management, ITDR, and Automation modules.</li>
                  <li><strong className="text-[#040404]">&ldquo;Customer Data&rdquo;</strong> means all data, content, and information submitted by or on behalf of the Customer through the Platform.</li>
                  <li><strong className="text-[#040404]">&ldquo;Authorised Users&rdquo;</strong> means employees, contractors, or agents of the Customer who are permitted access to the Platform under a valid subscription.</li>
                  <li><strong className="text-[#040404]">&ldquo;Order Form&rdquo;</strong> means a written or electronic order document executed by both parties specifying the subscription tier, scope, and fees.</li>
                  <li><strong className="text-[#040404]">&ldquo;Subscription Term&rdquo;</strong> means the period during which the Customer is licensed to access the Platform as specified in an Order Form.</li>
                  <li><strong className="text-[#040404]">&ldquo;Confidential Information&rdquo;</strong> means non-public technical, business, or operational information disclosed by either party to the other.</li>
                  <li><strong className="text-[#040404]">&ldquo;Documentation&rdquo;</strong> means technical manuals, API references, and user guides made available by Garnet.</li>
                  <li><strong className="text-[#040404]">&ldquo;Malicious Code&rdquo;</strong> means viruses, worms, time bombs, Trojan horses, or other harmful code intended to disrupt, damage, or gain unauthorised access to systems.</li>
                </ul>
              </section>

              {/* Section 3 */}
              <section id="s3" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="03" />
                <SectionTitle>Platform Access &amp; Accounts</SectionTitle>

                <SectionH3>Account Registration</SectionH3>
                <Para>
                  To access the Platform, the Customer must register an account and provide accurate, complete, and current information. Garnet reserves the right to reject or revoke accounts at its sole discretion.
                </Para>

                <SectionH3>Credentials</SectionH3>
                <Para>
                  Customers are responsible for maintaining the confidentiality of login credentials and for all activities occurring under their accounts. You must notify Garnet immediately at <ContactLink /> upon any suspected unauthorised use or security breach.
                </Para>

                <SectionH3>Authorised Users</SectionH3>
                <Para>
                  You may not share access credentials among multiple individuals. Each Authorised User must have their own unique credentials. The Customer is liable for any breach of these Terms by its Authorised Users.
                </Para>
              </section>

              {/* Section 4 */}
              <section id="s4" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="04" />
                <SectionTitle>Permitted Use &amp; Restrictions</SectionTitle>

                <SectionH3>Permitted Use</SectionH3>
                <Para>
                  Subject to these Terms and payment of applicable fees, Garnet grants the Customer a limited, non-exclusive, non-transferable, non-sublicensable licence to access and use the Platform solely for the Customer&apos;s internal business purposes during the Subscription Term.
                </Para>

                <SectionH3>Prohibited Activities</SectionH3>
                <Para>The Customer must not, and must not permit Authorised Users or third parties to:</Para>
                <ul className="list-disc pl-5 space-y-2 text-[14px] md:text-[15px] leading-[24px] md:leading-[26px] tracking-[-0.02em] text-[#6F6F6F] font-helvetica mb-4">
                  <li>Reverse engineer, decompile, disassemble, or attempt to derive the source code of the Platform.</li>
                  <li>Use the Platform to build a competing product or service.</li>
                  <li>Sublicense, resell, or otherwise transfer access to the Platform to any third party without written consent.</li>
                  <li>Upload or transmit Malicious Code or any content that violates applicable law.</li>
                  <li>Circumvent, disable, or interfere with any security features, access controls, or rate limits.</li>
                  <li>Use automated means (bots, scrapers, crawlers) to access the Platform beyond documented API usage.</li>
                  <li>Remove, alter, or obscure any proprietary notices or labels on the Platform.</li>
                  <li>Use the Platform in violation of applicable export control or sanctions regulations.</li>
                </ul>
              </section>

              {/* Section 5 */}
              <section id="s5" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="05" />
                <SectionTitle>Subscription &amp; Payment</SectionTitle>

                <SectionH3>Fees</SectionH3>
                <Para>
                  Subscription fees are as specified in the applicable Order Form. All fees are quoted in the currency stated in the Order Form and are exclusive of applicable taxes unless stated otherwise.
                </Para>

                <SectionH3>Invoicing &amp; Payment</SectionH3>
                <Para>
                  Unless otherwise agreed in writing, fees are invoiced annually in advance and are due within thirty (30) days of the invoice date. Garnet reserves the right to charge interest on overdue amounts at 1.5% per month or the maximum rate permitted by law, whichever is lower.
                </Para>

                <SectionH3>Taxes</SectionH3>
                <Para>
                  The Customer is responsible for all applicable taxes, levies, or duties imposed by taxing authorities, excluding taxes based on Garnet&apos;s net income.
                </Para>

                <SectionH3>Renewal</SectionH3>
                <Para>
                  Unless either party provides written notice of non-renewal at least sixty (60) days prior to the end of the then-current Subscription Term, subscriptions automatically renew for successive one-year periods at Garnet&apos;s then-current pricing.
                </Para>

                <SectionH3>Refunds</SectionH3>
                <Para>
                  All fees are non-refundable except as expressly stated in the Order Form or required by applicable law.
                </Para>
              </section>

              {/* Section 6 */}
              <section id="s6" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="06" />
                <SectionTitle>Intellectual Property</SectionTitle>

                <SectionH3>Garnet&apos;s IP</SectionH3>
                <Para>
                  All rights, title, and interest in and to the Platform, including all software, algorithms, models, UI/UX, branding, trademarks, and documentation, are and shall remain the exclusive property of Garnet. These Terms do not grant the Customer any rights to Garnet&apos;s intellectual property except the limited licence set out in Section 4.
                </Para>

                <SectionH3>Customer Data</SectionH3>
                <Para>
                  The Customer retains all rights to Customer Data. By using the Platform, the Customer grants Garnet a limited, non-exclusive, worldwide licence to process Customer Data solely as necessary to provide the Platform and as described in the Privacy Policy.
                </Para>

                <SectionH3>Feedback</SectionH3>
                <Para>
                  If the Customer provides feedback, suggestions, or ideas regarding the Platform (&ldquo;Feedback&rdquo;), Garnet may freely use such Feedback to improve its products and services without any obligation or compensation to the Customer.
                </Para>
              </section>

              {/* Section 7 */}
              <section id="s7" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="07" />
                <SectionTitle>Data &amp; Privacy</SectionTitle>
                <Para>
                  Garnet&apos;s collection, use, and protection of personal data is governed by the Garnet Privacy Policy, available at <a href="/privacy-policy" className="text-primary hover:underline">garnet.security/privacy-policy</a>, which is incorporated into these Terms by reference.
                </Para>
                <Para>
                  Where the Customer processes personal data of data subjects using the Platform, the parties may enter into a separate Data Processing Agreement (&ldquo;DPA&rdquo;) that governs such processing in compliance with applicable data protection regulations, including GDPR, DPDPA 2023 (India), and CCPA.
                </Para>
                <Para>
                  Garnet implements appropriate technical and organisational measures designed to protect Customer Data against unauthorised access, loss, or disclosure, consistent with its security obligations under applicable law and as described in the Garnet Trust Centre.
                </Para>
              </section>

              {/* Section 8 */}
              <section id="s8" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="08" />
                <SectionTitle>Confidentiality</SectionTitle>
                <Para>
                  Each party agrees to hold the other party&apos;s Confidential Information in strict confidence, using at least the same degree of care it uses to protect its own confidential information, but no less than reasonable care. Neither party shall disclose Confidential Information to any third party without the other party&apos;s prior written consent, except:
                </Para>
                <ul className="list-disc pl-5 space-y-2 text-[14px] md:text-[15px] leading-[24px] md:leading-[26px] tracking-[-0.02em] text-[#6F6F6F] font-helvetica mb-4">
                  <li>To employees, contractors, or advisors who need to know it and are bound by comparable confidentiality obligations.</li>
                  <li>As required by applicable law, regulation, or court order, provided that the receiving party gives prompt written notice to the disclosing party (to the extent legally permitted) and cooperates with efforts to limit disclosure.</li>
                </ul>
                <Para>
                  Confidential Information does not include information that: (a) is or becomes publicly available through no fault of the receiving party; (b) was already known to the receiving party without restriction; (c) is independently developed without use of or reference to the disclosing party&apos;s Confidential Information; or (d) is rightfully received from a third party without restriction.
                </Para>
                <Para>
                  Confidentiality obligations survive termination of these Terms for a period of three (3) years, except for trade secrets, which remain protected for as long as they qualify as trade secrets under applicable law.
                </Para>
              </section>

              {/* Section 9 */}
              <section id="s9" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="09" />
                <SectionTitle>Security Obligations</SectionTitle>
                <Para>
                  Garnet implements and maintains industry-standard technical and organisational measures to protect Customer Data, including encryption in transit and at rest, multi-factor authentication, role-based access controls, and continuous monitoring.
                </Para>
                <Para>
                  In the event of a confirmed security breach affecting Customer Data, Garnet will: (a) notify the affected Customer without undue delay and no later than seventy-two (72) hours after confirmation; (b) provide reasonable details about the nature and scope of the breach; (c) take all reasonable steps to contain and remediate the breach; and (d) cooperate with the Customer&apos;s investigation and regulatory notification obligations.
                </Para>
                <Para>
                  The Customer is responsible for maintaining the security of its own systems, credentials, and any integrations with the Platform, including ensuring that Authorised Users follow security best practices.
                </Para>
              </section>

              {/* Section 10 */}
              <section id="s10" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="10" />
                <SectionTitle>Warranties &amp; Disclaimers</SectionTitle>

                <SectionH3>Garnet Warranties</SectionH3>
                <Para>
                  Garnet warrants that: (a) the Platform will perform materially in accordance with the Documentation during the Subscription Term; (b) professional services will be performed with reasonable skill and care; and (c) Garnet has the authority to enter into these Terms and grant the rights described herein.
                </Para>

                <SectionH3>Disclaimer</SectionH3>
                <Para>
                  EXCEPT AS EXPRESSLY SET FORTH IN THESE TERMS, THE PLATFORM IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo;. GARNET DISCLAIMS ALL OTHER WARRANTIES, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. GARNET DOES NOT WARRANT THAT THE PLATFORM WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.
                </Para>
              </section>

              {/* Section 11 */}
              <section id="s11" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="11" />
                <SectionTitle>Limitation of Liability</SectionTitle>
                <Para>
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, REVENUE, DATA, OR BUSINESS OPPORTUNITY, ARISING OUT OF OR RELATED TO THESE TERMS, WHETHER BASED ON WARRANTY, CONTRACT, TORT, OR ANY OTHER LEGAL THEORY.
                </Para>
                <Para>
                  GARNET&apos;S TOTAL AGGREGATE LIABILITY UNDER THESE TERMS SHALL NOT EXCEED THE TOTAL FEES PAID OR PAYABLE BY THE CUSTOMER DURING THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM.
                </Para>
                <Para>
                  The limitations in this section do not apply to: (a) either party&apos;s breach of confidentiality obligations; (b) either party&apos;s indemnification obligations; (c) the Customer&apos;s payment obligations; or (d) liability that cannot be limited by applicable law.
                </Para>
              </section>

              {/* Section 12 */}
              <section id="s12" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="12" />
                <SectionTitle>Indemnification</SectionTitle>
                <Para>
                  The Customer shall indemnify, defend, and hold harmless Garnet and its affiliates, officers, directors, employees, and agents from any third-party claim, liability, damage, or expense (including reasonable legal fees) arising from: (a) the Customer&apos;s use of the Platform in violation of these Terms; (b) the Customer&apos;s breach of applicable law; or (c) any Customer Data that infringes a third party&apos;s intellectual property or privacy rights.
                </Para>
                <Para>
                  Garnet shall indemnify, defend, and hold harmless the Customer from any third-party claim that the Platform, as provided by Garnet, infringes a valid patent, copyright, or trademark of a third party, provided that the Customer promptly notifies Garnet and provides reasonable cooperation.
                </Para>
              </section>

              {/* Section 13 */}
              <section id="s13" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="13" />
                <SectionTitle>Term &amp; Termination</SectionTitle>

                <SectionH3>Term</SectionH3>
                <Para>
                  These Terms commence on the date the Customer first accesses the Platform or executes an Order Form and continue for the duration of the applicable Subscription Term, unless terminated earlier in accordance with this section.
                </Para>

                <SectionH3>Termination for Cause</SectionH3>
                <Para>
                  Either party may terminate these Terms if the other party: (a) materially breaches these Terms and fails to cure the breach within thirty (30) days of written notice; or (b) becomes subject to insolvency, bankruptcy, receivership, or similar proceedings.
                </Para>

                <SectionH3>Effect of Termination</SectionH3>
                <Para>
                  Upon termination: (a) all licences granted to the Customer immediately cease; (b) the Customer must stop using the Platform and delete all copies of Documentation; (c) Garnet will make Customer Data available for export for thirty (30) days, after which it will be securely deleted; and (d) all outstanding fees become immediately due and payable.
                </Para>

                <SectionH3>Survival</SectionH3>
                <Para>
                  Sections relating to Definitions, Intellectual Property, Confidentiality, Limitation of Liability, Indemnification, Governing Law, and this Survival clause shall survive termination.
                </Para>
              </section>

              {/* Section 14 */}
              <section id="s14" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="14" />
                <SectionTitle>Governing Law</SectionTitle>
                <Para>
                  These Terms and any dispute arising out of or in connection with them shall be governed by and construed in accordance with the laws of India. All disputes shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra, India.
                </Para>
                <Para>
                  Before initiating formal proceedings, the parties agree to attempt to resolve disputes through good-faith negotiation for a period of at least thirty (30) days. If the dispute is not resolved, either party may pursue mediation or court proceedings.
                </Para>
              </section>

              {/* Section 15 */}
              <section id="s15" className="mb-12 pb-12 border-b border-border">
                <SectionNum num="15" />
                <SectionTitle>Changes to Terms</SectionTitle>
                <Para>
                  Garnet reserves the right to modify these Terms at any time. We will provide at least thirty (30) days&apos; prior written notice of material changes via email or a prominent notice within the Platform. Continued use of the Platform after the effective date of updated Terms constitutes acceptance.
                </Para>
                <Para>
                  For enterprise customers with active Order Forms, material changes will not apply until the next renewal period unless agreed otherwise in writing.
                </Para>
              </section>

              {/* Section 16 */}
              <section id="s16">
                <SectionNum num="16" />
                <SectionTitle>Contact</SectionTitle>
                <Para>
                  For all questions, notices, or requests related to these Terms, please contact:
                </Para>
                <HighlightBox>
                  <strong className="text-[#040404]">Legal &amp; Compliance</strong><br />
                  Garnet Security Technologies Private Limited<br />
                  Email: <ContactLink /><br />
                  Website: <a href="https://garnet.security" className="text-primary hover:underline">garnet.security</a>
                </HighlightBox>
                <Para>
                  By using the Platform, you acknowledge that you have read, understood, and agree to these Terms and Conditions.
                </Para>
              </section>

            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default TermsConditionsPage;
