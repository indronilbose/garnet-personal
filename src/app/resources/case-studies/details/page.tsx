import IndustryBanner from "@/components/IndustryBanner/IndustryBanner";
import AboutClient from "@/components/AboutClient/AboutClient";
import CaseStudySolution from "@/components/CaseStudySolution/CaseStudySolution";
import IndustryCTA from "@/components/IndustryCTA/IndustryCTA";

export const metadata = {
    title: "Case Study Details | Garnet",
    description:
        "A deep dive into how Garnet helped a global enterprise unify identity security, eliminate access gaps, and achieve governance at scale.",
};

const challengeCards = [
    {
        title: "Lack Of Centralized Visibility",
        text: "Multiple Identity Systems Created Blind Spots, Making It Difficult To Track Access And Detect Risks In Real Time.",
    },
    {
        title: "Inefficient Access Governance",
        text: "Manual Provisioning And Deprovisioning Led To Delays, Errors, And Increased Risk Of Unauthorized Access.",
    },
    {
        title: "Privileged Access Risks",
        text: "Critical Systems Lacked Proper Controls Over Privileged Users, Increasing Exposure To Internal And External Threats.",
    },
    {
        title: "Compliance & Audit Challenges",
        text: "Disconnected Systems Made It Difficult To Generate Audit Trails And Meet Regulatory Requirements.",
    },
    {
        title: "Scalability Limitations",
        text: "As The Organization Grew, Identity Management Became Increasingly Complex And Difficult To Scale.",
    },
];

const solutionCards = [
    {
        title: "Unified Identity Visibility",
        text: "Centralized Dashboard Providing Real-Time Insights Into All Identities, Access Levels, And Risk Posture.",
    },
    {
        title: "Automated Identity Lifecycle Management",
        text: "Streamlined Onboarding, Role Changes, And Offboarding With Automated Workflows, Reducing Manual Effort And Errors.",
    },
    {
        title: "Privileged Access Management (PAM)",
        text: "Secured Critical Systems With Controlled, Monitored, And Time-Bound Privileged Access.",
    },
    {
        title: "Policy-Driven Access Governance",
        text: "Enforced Consistent Access Policies Across Users, Devices, And Applications.",
    },
    {
        title: "AI-Driven Risk Detection",
        text: "Leveraged Intelligent Analytics To Identify Anomalies, Detect Threats, And Improve Decision-Making.",
    },
    {
        title: "Seamless Integration Across Ecosystem",
        text: "Robust APIs Enabled Smooth Integration With Existing Enterprise Systems And Applications.",
    },
];

const impactCards = [
    {
        value: "50%",
        highlight: true,
        title: "Reduction In Identity-Related Risks",
        text: "Improved Visibility And Governance Significantly Reduced Unauthorized Access Incidents.",
    },
    {
        value: "60%",
        highlight: true,
        title: "Faster User Provisioning",
        text: "Automated Workflows Accelerated Onboarding And Access Management.",
    },
    {
        title: "Enhanced Compliance Readiness",
        text: "Centralized Audit Trails And Reporting Simplified Regulatory Compliance.",
    },
    {
        title: "Improved Operational Efficiency",
        text: "Reduced Manual Effort And IT Overhead, Enabling Teams To Focus On Strategic Initiatives.",
    },
    {
        title: "Stronger Privileged Access Control",
        text: "Secured Critical Systems With Full Monitoring And Accountability.",
    },
    {
        title: "Seamless User Experience",
        text: "Simplified And Secure Access Improved Productivity Across The Organization.",
    },
];
const outcomeCards = [
    {
        title: "Disconnected Identity Systems Unified Into A Single Platform",
    },
    {
        title: "Automated Identity Lifecycle And Access Governance",
    },
    {
        title: "Secured Privileged Access Across Critical Infrastructure",
    },
    {
        title: "AI-Driven Insights For Proactive Risk Management",
    },
    {
        title: "Scalable Architecture Supporting Enterprise Growth",
    },
];

const CaseStudyDetailsPage = () => {
    return (
        <main className="bg-white min-h-screen">
            <IndustryBanner
                image="/about-us/banner-image.jpg"
                title="Securing Enterprise Identities"
                subtitle="From Fragmented Access Control to a Unified Identity Platform"
                description="Strengthening security posture, reducing risk, and enabling seamless access governance through a converged identity architecture."
                buttonText="Read More"
                link="#"
                alt="Case Study Details Banner"
            />

            <AboutClient
                title="About the Client"
                description1="Our Client Is A Global Enterprise Operating Across Multiple Regions, Managing Thousands Of Employees, Partners, And Third-Party Vendors. With Rapid Digital Transformation, The Organization Relied On Multiple Disconnected Identity And Access Systems, Leading To Inefficiencies, Security Gaps, And Compliance Challenges."
                description2="Their Existing Setup Lacked Centralized Visibility And Control, Making It Difficult To Manage Identities, Enforce Policies, And Respond To Evolving Security Threats. As Identity Became The New Perimeter, The Organization Needed A Unified, Intelligent Identity Platform To Secure And Govern Access At Scale."
            />
            <CaseStudySolution
                subtitle="Background"
                title="Fragmented Identity Systems Limiting Security & Control"
                description="The Organization Faced Several Challenges Due to Siloed Identity Tools and Manual Processes:"
                cards={challengeCards}
            />

            <CaseStudySolution
                subtitle="Our Solution"
                title="Garnet's Converged Identity Platform"
                description="Garnet Implemented A Unified Platform Integrating IAM, IGA, PAM, EPM, And ISPM Capabilities Into A Single Intelligent System."
                cards={solutionCards}
            />

            <CaseStudySolution
                subtitle="Impact"
                title="Stronger Security, Faster Operations, Scalable Growth"
                description="Garnet’s implementation delivered measurable improvements across security, efficiency, and user experience:"
                cards={impactCards}
            />
            <CaseStudySolution
                title="Quick Highlights"
                description="Garnet’s Implementation Delivered Measurable Improvements Across Security, Efficiency, And User Experience:"
                cards={outcomeCards}
            />
            <IndustryCTA
                backgroundImage="/home/jumbotron.webp"
                title="Looking To Secure And Scale Your Identity Infrastructure?"
                subtitle="Build A Future-Ready Identity Ecosystem With Garnet’s Converged Platform."
                pt={true}
            />
        </main>
    );
};

export default CaseStudyDetailsPage;
