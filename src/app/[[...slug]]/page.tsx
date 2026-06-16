import React from "react";
import { notFound } from "next/navigation";
import { fetchPageBySlug } from "@/services/pages.service";
import { fetchLatestInsights } from "@/services/blogs.service";

// Components
import HeroSection from "@/components/home/HeroSection";
import VideoSection from "@/components/home/VideoSection";
import FragmentationSection from "@/components/home/FragmentationSection";
import UnifiedIdentityCard from "@/components/home/UnifiedIdentityCard";
import IdentityGrid from "@/components/home/IdentityGrid";
import IndustryBanner from "@/components/IndustryBanner/IndustryBanner";
import ProblemStatement from "@/components/ProblemStatement/ProblemStatement";
import KeyFeatures from "@/components/KeyFeatures/KeyFeatures";
import ArchitectureDiagram from "@/components/ArchitectureDiagram/ArchitectureDiagram";
import IndustrySolutionCarousel from "@/components/IndustrySolutionCarousel/IndustrySolutionCarousel";
import IndustryInsights from "@/components/IndustryInsights/IndustryInsights";
import IndustryCTA from "@/components/IndustryCTA/IndustryCTA";
import IndustryChallenges from "@/components/IndustryChallenges/IndustryChallenges";
import AgentArchitecture from "@/components/AgentArchitecture/AgentArchitecture";
import ComparisonGrid from "@/components/ComparisonGrid/ComparisonGrid";
import NewEventCard from "@/components/EventCard/NewEventCard";
import LifeAtGarnet from "@/components/CareerPage/LifeAtGarnet";
import WisdomEarnedSection from "@/components/AboutUs/WisdomEarnedSection";
import GarnetStorySection from "@/components/AboutUs/GarnetStorySection";
import ManyDisciplinesSection from "@/components/AboutUs/ManyDisciplinesSection";
import OurMissionSection from "@/components/AboutUs/OurMissionSection";
import CareerForm from "@/components/CareerPage/CareerForm";

interface Props {
  params: Promise<{
    slug?: string[];
  }>;
}

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug ? resolvedParams.slug.join("/") : "home";
  const page = await fetchPageBySlug(slug);
  if (!page) {
    return {
      title: "Page Not Found | Garnet Security",
    };
  }
  return {
    title: `${page.name} | Garnet`,
    description:
      page.values?.dynamic_zone?.[0]?.subtitle ||
      page.values?.dynamic_zone?.[0]?.description ||
      "AI-powered converged identity platform",
  };
}

function renderSection(section: any, index: number, latestInsights: any[]) {
  const type = section.__component;
  switch (type) {
    case "banner":
      return (
        <HeroSection
          key={index}
          title={section.title}
          description={section.description}
          backgroundImage={section.backgroundimage?.url}
          buttons={section.button}
        />
      );
    case "videosection":
      return (
        <VideoSection
          key={index}
          heading={section.heading}
          description={section.description}
          buttontext={section.buttontext}
          buttonlink={section.buttonlink}
          videoUrl={section.videofile?.url}
          thumbnailUrl={section.thumbnailimage?.url}
        />
      );
    case "fragmentationsection":
      return (
        <FragmentationSection
          key={index}
          heading={section.heading}
          description={section.description}
          pillars={section.pillars}
          backgroundImage={section.backgroundimage?.url}
          bottomImage={section.bottomimage?.url}
        />
      );
    case "unified-identity-slider":
      return (
        <UnifiedIdentityCard
          key={index}
          slides={section.slides}
          backgroundImage={section.backgroundimage}
          glogo={section.glogo}
        />
      );
    case "identity-grid":
      return (
        <IdentityGrid
          key={index}
          heading={section.heading}
          cards={section.cards}
          hoverPattern={section.hoverpattern?.url}
          backgroundImage={section.backgroundimage?.url}
        />
      );
    case "industry-banner":
      return (
        <IndustryBanner
          key={index}
          title={section.title}
          subtitle={section.subtitle}
          description={section.description}
          description2={section.description2}
          buttonText={section.buttontext}
          link={section.link}
          image={section.image?.url}
          alt={section.alt}
          buttonWidth="fit-content"
        />
      );
    case "problem-statement": {
      const points = Array.isArray(section.points)
        ? section.points.map((p: any) => typeof p === "string" ? p : (p?.text || ""))
        : [];
      return (
        <ProblemStatement
          key={index}
          title={section.title}
          highlightText={section.highlighttext}
          description1={section.description1}
          description2={section.description2}
          description3={section.description3}
          pointsTitle={section.pointstitle}
          points={points}
          image={section.image?.url}
        />
      );
    }
    case "key-features": {
      const cols =
        section.number === "2" ||
          section.number === "3" ||
          section.number === "4"
          ? (Number(section.number) as 2 | 3 | 4)
          : 4;

      return (
        <KeyFeatures
          key={index}
          title={section.title}
          subtitle={section.subtitle}
          features={section.features}
          bgImage={section.boolean}
          cols={cols}
        />
      );
    }
    case "architecturediagram":
      return (
        <ArchitectureDiagram
          key={index}
          title={section.title}
          image={section.image?.url}
          alt={section.alt}
        />
      );
    case "solutioncarousel":
      return (
        <IndustrySolutionCarousel
          key={index}
          leftTitle={section.lefttitle}
          leftCategory={section.leftcategory}
          buttonTitle={section.buttontitle}
          slides={(section.carouselslides ?? []).map((slide: any) => ({
            rightTitle: slide.title,
            rightDescription: slide.description,
            icon: slide.icon?.url || "",
          }))}
        />
      );
    case "industry-insights":
      return (
        <IndustryInsights
          key={index}
          title={section.title}
          articles={latestInsights}
          viewMoreHref={section.viewmorelink}
        />
      );
    case "industry-cta":
      return (
        <IndustryCTA
          key={index}
          title={section.title}
          subtitle={section.subtitle}
          backgroundImage={section.backgroundimage?.url}
          mobileBackgroundImage={section.mobilebackgroundimage?.url}
          buttonText={section.button?.[0]?.btntext || "Pick A Slot"}
        />
      );
    case "industry-challenges": {
      const challenges = Array.isArray(section.challenges)
        ? section.challenges.map((c: any) => typeof c === "string" ? { text: c } : { text: c?.text || "" })
        : [];
      return (
        <IndustryChallenges
          key={index}
          title={section.title}
          challenges={challenges}
          imageSrc={section.image?.url}
          imageAlt={section.imagealt}
        />
      );
    }
    case "agent-architecture": {
      const points = Array.isArray(section.points)
        ? section.points.map((p: any) => typeof p === "string" ? p : (p?.text || ""))
        : [];
      return (
        <AgentArchitecture
          key={index}
          title={section.title}
          subtitle={section.subtitle}
          points={points}
        />
      );
    }
    case "comparison-grid":
      return (
        <ComparisonGrid
          key={index}
          title={section.title}
          description={section.description}
          cards={section.cards}
        />
      );
    case "event-card":
      return (
        <NewEventCard
          key={index}
          tag={section.tag}
          headerTitle={section.headertitle}
          headerDescription={section.headerdescription}
          eventLink={section.eventlink}
          eventImage={section.eventimage?.url}
        />
      );
    case "life-at-garnet":
      return (
        <React.Fragment key={index}>
          <LifeAtGarnet
            title={section.title}
            paragraphs={section.paragraphs}
            image={section.image?.url}
          />
          <CareerForm />
          <IndustryCTA
            backgroundImage="/home/jumbotron.webp"
            mobileBackgroundImage="/home/jumbotron.webp"
            title="In The Spotlight"
            subtitle="As We Begin Our Journey, We Look Forward To Sharing Milestones, Announcements, And Media Features Here."
            pt={false}
          />
        </React.Fragment>
      );
    case "wisdom-earned-section":
      return (
        <WisdomEarnedSection
          key={index}
          title={section.title}
          paragraphs={section.paragraphs}
          wisdomcards={section.wisdomcards}
        />
      );
    case "garnet-story-section":
      return (
        <GarnetStorySection
          key={index}
          quote={section.quote}
          closingtext={section.closingtext}
          linkingtext={section.linkingtext}
          problemcards={section.problemcards}
          bottombanner={section.bottombanner}
        />
      );
    case "many-disciplines-section":
      return (
        <ManyDisciplinesSection
          key={index}
          title={section.title}
          cardicon={section.cardicon}
          disciplines={section.disciplines}
          backgroundimage={section.backgroundimage}
          introparagraphs={section.introparagraphs}
          bottombannerimage={section.bottombannerimage}
        />
      );
    case "our-mission-section":
      return (
        <OurMissionSection
          key={index}
          title={section.title}
          overline={section.overline}
          discription={section.discription}
        />
      );
    default:
      console.warn(`[DynamicZone] Unknown component: ${type}`);
      return null;
  }
}

export default async function Page({ params }: Props) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug ? resolvedParams.slug.join("/") : "home";
  const page = await fetchPageBySlug(slug);

  if (!page) {
    notFound();
  }

  console.log(`[CMS Dynamic Page Router] Resolved slug "${slug}" -> Page data:`, JSON.stringify(page, null, 2));

  const sections = page.values?.dynamic_zone ?? [];
  const latestInsights = await fetchLatestInsights();

  return (
    <main className="bg-white min-h-screen">
      {sections.map((section: any, idx: number) => renderSection(section, idx, latestInsights))}
    </main>
  );
}
