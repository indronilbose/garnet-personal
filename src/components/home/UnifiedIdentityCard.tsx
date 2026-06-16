"use client";

import Container from "@/components/Container/Container";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi, } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { parseLineBreaks } from "@/lib/parseLineBreaks";

const slides = [
  {
    id: 0,
    title: "Identity Fabric",
    subtitle: "IAM & IGA",
    body: "Unify Identity Governance And Access Across All Users And Systems To Manage Roles, Enforce Policies And Ensure The Right Access At The Right Time.",
    icon: "/Unifield/u1.png",
    leftLabel: "Identity Fabric (IAM & IGA)",
    leftBanner: "Weave every identity into one secure fabric.",
    leftDescription: "Communicates platform unification. 'Secure fabric' evokes both technical and strategic depth. Keywords land naturally.",
  },
  {
    id: 1,
    title: "Privilege & Access Control",
    subtitle: "PAM & Secrets",
    body: "Control And Monitor Privileged Access With Precision To Enforce Least Privilege Through Just-In-Time Access And Session Governance.",
    icon: "/Unifield/u2.png",
    leftLabel: "Privilege & Access Control (PAM)",
    leftBanner: "Eliminate standing privilege. Enforce least access.",
    leftDescription: "Two-part structure creates rhythm and authority. Directly addresses the #1 PAM use case: eliminating persistent privilege.",
  },
  {
    id: 2,
    title: "Secrets & Credential Management",
    subtitle: "",
    body: "Secure Sensitive Credentials Across Systems, Applications And Pipelines To Automate Vaulting, Rotation, And Access Control For Secrets.",
    icon: "/Unifield/u3.png",
    leftLabel: "Secrets & Credential Management",
    leftBanner: "Rotate secrets before threats exploit them.",
    leftDescription: "Action-oriented urgency. Frames proactive rotation as a competitive advantage over reactive breach response.",
  },
  {
    id: 3,
    title: "Identity Threat Detection & Risk Intelligence",
    subtitle: "",
    body: "Continuously Detect And Respond To Identity-Based Threats To Leverage Behavioral Analytics And Real-Time Risk Scoring For Proactive Security.",
    icon: "/Unifield/u4.png",
    leftLabel: "Identity Threat Detection & Risk Intelligence",
    leftBanner: "Detect identity threats before damage is done.",
    leftDescription: "Clear value proposition: speed of detection. Speaks to CISO's priority of reducing mean-time-to-detect (MTTD).",
  },
  {
    id: 4,
    title: "Lifecycle & Automation",
    subtitle: "",
    body: "Eliminate Manual Identity Operations With Policy-Driven Workflows. Automate Provisioning, Deprovisioning And Access Approvals At Scale.",
    icon: "/Unifield/u5.png",
    leftLabel: "Lifecycle & Automation",
    leftBanner: "Automate every identity lifecycle, end-to-end.",
    leftDescription: "Scope ('every', 'end-to-end') signals completeness. 'Automate' resonates with DevOps and architect personas equally.",
  },
];

interface SlideItem {
  id?: number | string;
  title: string;
  subtitle?: string;
  body: string;
  icon: string | { url: string };
  leftLabel?: string;
  leftBanner?: string;
  leftDescription?: string;
  leftlabel?: string;
  leftbanner?: string;
  leftdescription?: string;
}

interface UnifiedIdentityCardProps {
  slides?: SlideItem[];
  backgroundImage?: string | { url: string };
  glogo?: string | { url: string };
}

const defaultSlides: SlideItem[] = [
  {
    id: 0,
    title: "Identity Fabric",
    subtitle: "IAM & IGA",
    body: "Unify Identity Governance And Access Across All Users And Systems To Manage Roles, Enforce Policies And Ensure The Right Access At The Right Time.",
    icon: "/Unifield/u1.png",
    leftLabel: "Identity Fabric (IAM & IGA)",
    leftBanner: "Weave every identity into one secure fabric.",
    leftDescription: "Communicates platform unification. 'Secure fabric' evokes both technical and strategic depth. Keywords land naturally.",
  },
  {
    id: 1,
    title: "Privilege & Access Control",
    subtitle: "PAM & Secrets",
    body: "Control And Monitor Privileged Access With Precision To Enforce Least Privilege Through Just-In-Time Access And Session Governance.",
    icon: "/Unifield/u2.png",
    leftLabel: "Privilege & Access Control (PAM)",
    leftBanner: "Eliminate standing privilege. Enforce least access.",
    leftDescription: "Two-part structure creates rhythm and authority. Directly addresses the #1 PAM use case: eliminating persistent privilege.",
  },
  {
    id: 2,
    title: "Secrets & Credential Management",
    subtitle: "",
    body: "Secure Sensitive Credentials Across Systems, Applications And Pipelines To Automate Vaulting, Rotation, And Access Control For Secrets.",
    icon: "/Unifield/u3.png",
    leftLabel: "Secrets & Credential Management",
    leftBanner: "Rotate secrets before threats exploit them.",
    leftDescription: "Action-oriented urgency. Frames proactive rotation as a competitive advantage over reactive breach response.",
  },
  {
    id: 3,
    title: "Identity Threat Detection & Risk Intelligence",
    subtitle: "",
    body: "Continuously Detect And Respond To Identity-Based Threats To Leverage Behavioral Analytics And Real-Time Risk Scoring For Proactive Security.",
    icon: "/Unifield/u4.png",
    leftLabel: "Identity Threat Detection & Risk Intelligence",
    leftBanner: "Detect identity threats before damage is done.",
    leftDescription: "Clear value proposition: speed of detection. Speaks to CISO's priority of reducing mean-time-to-detect (MTTD).",
  },
  {
    id: 4,
    title: "Lifecycle & Automation",
    subtitle: "",
    body: "Eliminate Manual Identity Operations With Policy-Driven Workflows. Automate Provisioning, Deprovisioning And Access Approvals At Scale.",
    icon: "/Unifield/u5.png",
    leftLabel: "Lifecycle & Automation",
    leftBanner: "Automate every identity lifecycle, end-to-end.",
    leftDescription: "Scope ('every', 'end-to-end') signals completeness. 'Automate' resonates with DevOps and architect personas equally.",
  },
];

export default function UnifiedIdentityCard({
  slides = defaultSlides,
  backgroundImage = "/Unifield/unified-ectangle-bg.svg",
  glogo = "/Unifield/g-icon.svg",
}: UnifiedIdentityCardProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const bgUrl = typeof backgroundImage === "string" ? backgroundImage : (backgroundImage?.url || "/Unifield/unified-ectangle-bg.svg");
  const glogoUrl = typeof glogo === "string" ? glogo : (glogo?.url || "/Unifield/g-icon.svg");

  return (
    <Container withGrid pt pb noPadding className="bg-white">
      <div className="relative group">
        <Carousel
          setApi={setApi}
          opts={{
            loop: true,
          }}
          className="w-full"
        >
          {/* Static Controls Layer */}
          <div className="absolute top-6 right-6 md:top-10 md:right-10 xl:right-12 z-20 flex items-center gap-2 pointer-events-auto">
            <button
              onClick={() => api?.scrollPrev()}
              className={cn(
                "w-9 h-9 md:w-8 md:h-8 rounded-[10px] border-[2.5px] border-gray-900 flex items-center justify-center transition-all hover:bg-gray-50 active:scale-90 bg-white",
                !api?.canScrollPrev() && "opacity-30 cursor-not-allowed"
              )}
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-gray-900" />
            </button>
            <button
              onClick={() => api?.scrollNext()}
              className={cn(
                "w-9 h-9 md:w-8 md:h-8 rounded-[10px] border-[2.5px] border-gray-900 flex items-center justify-center transition-all hover:bg-gray-50 active:scale-90 bg-white",
                !api?.canScrollNext() && "opacity-30 cursor-not-allowed"
              )}
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-900" />
            </button>
          </div>

          <CarouselContent className="ml-0">
            {slides.map((slide, idx) => {
              const slideIcon = typeof slide.icon === "string" ? slide.icon : (slide.icon?.url || "");
              const slideId = slide.id !== undefined ? slide.id : idx;

              return (
                <CarouselItem key={slideId} className="pl-0">
                  <div
                    className="flex flex-col lg:flex-row overflow-hidden h-auto lg:min-h-[clamp(400px,65vh,520px)]"
                  >
                    {/* Left Dynamic Section */}
                    <div className="lg:w-1/2 flex flex-col justify-between p-6 md:p-10 xl:p-12 relative overflow-hidden min-w-0 bg-black h-[380px] lg:h-auto">
                      <div className="absolute inset-0 z-0">
                        <Image
                          src={bgUrl}
                          alt="Background Decoration"
                          fill
                          className="object-cover"
                          priority
                        />
                      </div>
                      <div className="relative z-10 mt-10 lg:mt-0">
                        <h2 className="text-white mb-6 capitalize align-middle text-[28px] md:text-[32px] lg:text-[40px] font-medium leading-[1.1] md:leading-[1] tracking-[-0.05em] w-full lg:w-[488px]">
                          {parseLineBreaks(slide.leftBanner || slide.leftbanner)}
                        </h2>
                      </div>

                      <div className="relative z-10 mt-8 lg:mt-auto">
                        <div className="flex flex-col gap-5">
                          <div className="w-10 h-10 flex items-center justify-center relative">
                            <Image
                              src={glogoUrl}
                              alt="G Logo"
                              width={40}
                              height={40}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <p className="text-white capitalize align-middle text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[26px] tracking-[-0.05em] max-w-[500px]">
                            {parseLineBreaks(slide.leftDescription || slide.leftdescription)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Dynamic Section */}
                    <div className="lg:w-1/2 p-6 md:p-10 xl:p-12 pb-24 md:pb-10 flex flex-col justify-center relative min-w-0 bg-white h-[420px] lg:h-auto">
                      <div className="flex flex-col pt-2 lg:pt-4">
                        <div className="mb-4 relative inline-block w-fit">
                          <Image
                            src={slideIcon}
                            alt={slide.title}
                            width={96}
                            height={96}
                            className="w-20 h-20 md:w-24 md:h-24 object-contain relative z-10"
                          />
                        </div>

                        <h3 className="text-gray-900 mb-2 capitalize align-middle text-[28px] md:text-[32px] lg:text-[40px] font-medium leading-[1.1] md:leading-[1] tracking-[-0.05em]">
                          {parseLineBreaks(slide.title)}
                        </h3>

                        {slide.subtitle && (
                          <p className="text-[#6F6F6F] mb-6 capitalize align-middle text-[18px] md:text-[22px] lg:text-[24px] font-normal leading-[1.2] md:leading-[1] tracking-[-0.05em]">
                            {parseLineBreaks(slide.subtitle)}
                          </p>
                        )}

                        <p className="text-gray-600 capitalize align-middle text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[26px] tracking-[-0.05em] max-w-[500px]">
                          {parseLineBreaks(slide.body)}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          {/* Static Pagination Layer */}
          <div className="absolute bottom-10 right-6 md:right-10 xl:right-12 z-20 flex items-center gap-2 pointer-events-auto">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => api?.scrollTo(i)}
                className={cn(
                  "h-[6px] w-8 transition-all duration-300 rounded-sm",
                  current >= i
                    ? "bg-[#ED1B24]"
                    : "bg-gray-200 hover:bg-gray-300"
                )}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </Carousel>
      </div>
    </Container>
  );
}