import CaseStudiesBanner from '@/components/CaseStudies/CaseStudiesBanner';
import Container from '@/components/Container/Container';
import IndustryBanner from '@/components/IndustryBanner/IndustryBanner';
import IndustryCTA from '@/components/IndustryCTA/IndustryCTA';
import IndustryInsights from '@/components/IndustryInsights/IndustryInsights';

export const metadata = {
    title: 'Case Studies | Garnet',
    description: 'Explore how Garnet has helped enterprises transform their identity security posture and achieve unified control.',
};

const caseStudiesData = [
    {
        id: "cs-1",
        tag: "CASE STUDY",
        date: "OCT 24, 2026",
        title: "Rethinking Identity Security in Fragmented Enterprise Environments",
        linkLabel: "Read More",
        href: "/resources/case-studies/details",
        image: "/home/Intell/Intelligence-one.svg",
    },
    {
        id: "cs-2",
        tag: "WHITE PAPER",
        date: "MAR 18, 2026",
        title: "The Unified Identity Platform: From Fragmentation to Control",
        linkLabel: "Read More",
        href: "/resources/case-studies/details",
        image: "/home/Intell/Intelligence-two.svg",
    },
    {
        id: "cs-3",
        tag: "RESEARCH",
        date: "SEP 28, 2026",
        title: "Garnet Advances Identity Intelligence for Modern Enterprise Security",
        linkLabel: "Read More",
        href: "/resources/case-studies/details",
        image: "/home/Intell/Intelligence-three.svg",
    },
    {
        id: "cs-4",
        tag: "CASE STUDY",
        date: "OCT 24, 2026",
        title: "Architecting Resilience in Decoupled Global Energy Grids",
        linkLabel: "Read More",
        href: "/resources/case-studies/details",
        image: "/home/Intell/Intelligence-one.svg",
    },
    {
        id: "cs-5",
        tag: "WHITE PAPER",
        date: "OCT 12, 2026",
        title: "The Autonomous Enterprise: From Concept to Production",
        linkLabel: "Read More",
        href: "/resources/case-studies/details",
        image: "/home/Intell/Intelligence-two.svg",
    },
    {
        id: "cs-6",
        tag: "RESEARCH",
        date: "SEP 28, 2026",
        title: "Assimilate AI Expands Edge Capabilities for Arctic Energy Ops",
        linkLabel: "Read More",
        href: "/resources/case-studies/details",
        image: "/home/Intell/Intelligence-three.svg",
    },
    {
        id: "cs-7",
        tag: "CASE STUDY",
        date: "OCT 24, 2026",
        title: "Architecting Resilience in Decoupled Global Energy Grids",
        linkLabel: "Read More",
        href: "/resources/case-studies/details",
        image: "/home/Intell/Intelligence-one.svg",
    },
    {
        id: "cs-8",
        tag: "WHITE PAPER",
        date: "OCT 12, 2026",
        title: "The Autonomous Enterprise: From Concept to Production",
        linkLabel: "Read More",
        href: "/resources/case-studies/details",
        image: "/home/Intell/Intelligence-two.svg",
    },
    {
        id: "cs-9",
        tag: "RESEARCH",
        date: "SEP 28, 2026",
        title: "Assimilate AI Expands Edge Capabilities for Arctic Energy Ops",
        linkLabel: "Read More",
        href: "/resources/case-studies/details",
        image: "/home/Intell/Intelligence-three.svg",
    },
];

const CaseStudiesPage = () => {
    return (
        <main className="bg-white min-h-screen">
            {/* <CaseStudiesBanner
        image="/about-us/banner-image.jpg"
        title="Securing Enterprise Identities"
        subtitle="From Fragmented Access Control to a Unified Identity Platform"
        description="Strengthening security posture, reducing risk, and enabling seamless access governance through a converged identity architecture."
        buttonText="Read More"
        link="#"
        alt="Case Studies Banner"
      /> */}

            <IndustryBanner
                image="/about-us/banner-image.jpg"
                title="Securing Enterprise Identities"
                subtitle="From Fragmented Access Control to a Unified Identity Platform"
                description="Strengthening security posture, reducing risk, and enabling seamless access governance through a converged identity architecture."
                buttonText="Read More"
                link="#"
                alt="Case Studies Banner"
            />
            <section className="bg-white lg:-mt-10 relative z-10">
                {/* <Container withGrid pt pb className="relative px-10"> */}
                <Container withGrid noPadding pb>
                    <IndustryInsights
                        title="Identity Intelligence"
                        articles={caseStudiesData}
                        pt={false}
                        pb={false}
                    />
                </Container>
            </section>
            <Container withGrid noPadding pt>
                <IndustryCTA
                    backgroundImage="/home/jumbotron.webp"
                    title="Join the Conversation"
                    subtitle="Follow Garnet for the latest insights on identity security, product updates, and industry trends."
                    pt={false}
                />
            </Container>
        </main >
    );
};

export default CaseStudiesPage;