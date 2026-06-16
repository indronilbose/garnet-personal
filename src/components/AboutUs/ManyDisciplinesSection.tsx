import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import AboutIcon from "../../../public/about-us/About-Icon.png";

const HN = `"Helvetica Neue", Helvetica, Arial, sans-serif`;

interface Discipline {
  id?: string;
  title: string;
  body?: string;
  discription?: string;
}

const disciplines: Discipline[] = [
  {
    id: "disc-1",
    title: "Cloud & Infrastructure Architects",
    body: "Modern workloads don't live on-premises. They live in AWS, Azure, and GCP — distributed, dynamic, and hybrid. Garnet's cloud architects ensured that every access control and identity workflow was built to operate natively in the environments where real workloads actually run. Not bolted on. Born there.",
  },
  {
    id: "disc-2",
    title: "DevOps & Engineering Leaders",
    body: "Developers move fast — and a security platform that slows them down isn't adopted, it's worked around, which is far more dangerous. Garnet's engineering advisors brought experience building and securing CI/CD pipelines at scale, informing how Garnet integrates secrets management and access controls without breaking developer velocity.",
  },
  {
    id: "disc-3",
    title: "Risk & Compliance Specialists",
    body: "SOX, PCI-DSS, HIPAA, ISO 27001 — these aren't just acronyms. They're the frameworks that define regulatory accountability. Garnet's compliance specialists shaped the platform's audit capabilities and certification workflows to meet the demands of real regulatory scrutiny — not just checkbox compliance.",
  },
  {
    id: "disc-4",
    title: "Human Resources & Workforce Leaders",
    body: "Identity is ultimately about people. Employees join organizations, change roles, and leave — and every transition is a moment of potential security exposure if not managed precisely. HR and workforce leaders helped design identity lifecycle workflows that align with how organizations actually manage their people, not how vendors assume they do.",
  },
  {
    id: "disc-5",
    title: "IT Operations Professionals",
    body: "The best security platform is useless if it creates chaos for IT teams. Garnet's IT operations advisors ensured that enterprise deployment, helpdesk workflows, and end-user experience remained central to every design decision — building a platform that security teams love and IT teams can actually manage.",
  },
  {
    id: "disc-6",
    title: "Threat Intelligence Analysts",
    body: "Understanding how attackers think is inseparable from building controls that stop them. Garnet's threat intelligence advisors brought frontline breach response experience and stress-tested the platform against the most sophisticated attack patterns — ensuring Garnet doesn't just pass audits, but actually stops the attacks that matter.",
  },
];

interface ManyDisciplinesSectionProps {
  title?: string;
  cardicon?: { url: string } | string;
  disciplines?: Discipline[];
  backgroundimage?: { url: string } | string;
  introparagraphs?: (string | { text: string })[];
  bottombannerimage?: { url: string } | string;
}

const ManyDisciplinesSection = ({
  title,
  cardicon,
  disciplines: cmsDisciplines,
  backgroundimage,
  introparagraphs,
  bottombannerimage,
}: ManyDisciplinesSectionProps) => {
  const displayTitle = title || "Many Disciplines.\nOne Platform.";
  
  const displayParagraphs = introparagraphs
    ? introparagraphs.map((p) => (typeof p === "string" ? p : (p?.text || "")))
    : [
        "The decision to build Garnet was made by cybersecurity experts. But the founders understood something crucial from the start: security doesn't operate in isolation. Identity touches everything — the way people work, the way code is deployed, the way compliance is maintained, the way new employees are onboarded and departing ones are offboarded.",
        "Building a platform that truly works in the real world required more than deep cybersecurity expertise. It required voices from every discipline that identity security intersects — and the humility to listen to them.",
        "As Garnet took shape, the founding team made a deliberate and defining choice: they brought in Subject Matter Experts from across the spectrum of enterprise operations. Not as consultants engaged for a few hours, but as genuine collaborators who helped shape the architecture, the workflows, and the philosophy of the platform itself."
      ];

  const displayDisciplines = cmsDisciplines || disciplines;
  
  const displayBg = (typeof backgroundimage === "object" ? backgroundimage?.url : backgroundimage) || "/home/indenti-risk-bg.jpg";
  const displayBanner = (typeof bottombannerimage === "object" ? bottombannerimage?.url : bottombannerimage) || "/about-us/about-us-banner-two.webp";
  
  const displayIcon = (typeof cardicon === "object" ? cardicon?.url : cardicon) || AboutIcon;

  return (
    <section className="relative w-full bg-white overflow-hidden">
      <Container withGrid pt pb={false} className="relative z-10">
        {/* ── Section title ── */}
        <h2 className="font-helvetica font-medium text-[28px] md:text-[32px] lg:text-[40px] leading-tight md:leading-none tracking-[-0.05em] capitalize text-garnet m-0 mb-9 text-center mx-auto w-full max-w-[329px] h-auto md:h-[98px] flex items-center justify-center whitespace-pre-line">
          {displayTitle}
        </h2>

        {/* ── Introductory paragraphs ── */}
        <div className="flex flex-col gap-5 mb-[60px] w-full max-w-[983px] mx-auto min-h-0 md:min-h-[260px] justify-center">
          {displayParagraphs.map((para, idx) => (
            <p 
              key={idx}
              className="font-helvetica font-normal text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] tracking-[-0.05em] capitalize text-muted text-center m-0"
            >
              {para}
            </p>
          ))}
        </div>
      </Container>

      {/* ── 6-card grid area (Full Width Background) ── */}
      <div className="relative w-full bg-garnet py-[80px] md:py-[120px] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={displayBg}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 justify-items-center">
            {displayDisciplines.map((d, idx) => {
              const bodyText = d.body || d.discription || "";
              return (
                <div
                  key={d.id || idx}
                  className="flex flex-col items-start p-[20px] md:p-[30px] gap-[16px] md:gap-[26px] bg-white w-full max-w-[430px] h-auto md:h-[361px] shadow-lg  "
                >
                  <Image
                    src={displayIcon}
                    alt=""
                    aria-hidden="true"
                    className="md-card__icon"
                    width={30}
                    height={30}
                  />
                  <div className="flex flex-col gap-[14px] w-full">
                    <h3 className="font-helvetica font-medium text-[18px] md:text-[22px] leading-tight md:leading-[1.1] tracking-[-0.05em] text-garnet m-0 capitalize w-full max-w-[370px]">
                      {d.title}
                    </h3>
                    <p className="font-helvetica font-normal text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] tracking-[-0.05em] capitalize text-muted m-0 w-full max-w-[370px]">
                      {bodyText}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
      <div className="w-full">
        <div className="relative w-full overflow-hidden">
          <Image
            src={displayBanner}
            alt="Life at Garnet office environment"
            width={1410}
            height={500}
            className="w-full h-auto object-cover block"
            priority={false}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default ManyDisciplinesSection;
