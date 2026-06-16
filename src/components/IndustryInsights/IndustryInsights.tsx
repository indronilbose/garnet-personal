"use client";

import Link from "next/link";
import Image from "next/image";
import Container from "../Container/Container";
import { cn } from "@/lib/utils";

interface Article {
  id: string | number;
  tag: string;
  date: string;
  title: string;
  linkLabel: string;
  href: string;
  image: string;
}

interface IndustryInsightsProps {
  title: string;
  articles: Article[];
  className?: string;
  pt?: boolean;
  pb?: boolean;
  showTag?: boolean;
  viewMoreHref?: string;
  hideViewMore?: boolean;
}

export default function IndustryInsights({
  title,
  articles,
  className,
  pt = true,
  pb = true,
  showTag = true,
  viewMoreHref = "#",
  hideViewMore = false
}: IndustryInsightsProps) {
  return (
    <Container withGrid pt={pt} pb={pb} className={cn("bg-white", className)}>
      <section className="py-12 md:py-16 md:px-4">
        <div className="flex items-baseline justify-between mb-8 lg:mb-10 gap-4">
          <h2 
            className="capitalize align-middle text-[#040404] text-[28px] md:text-[32px] lg:text-[40px] font-medium leading-[1.1] md:leading-[100%] tracking-[-0.05em]" 
            style={{ 
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              verticalAlign: "middle"
            }}
          >
            {title}
          </h2>
          {!hideViewMore && (
            <Link
              href={viewMoreHref}
              className="text-[#ED1B24] hover:opacity-70 transition-opacity whitespace-nowrap align-middle"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "16px",
                fontWeight: 500,
                lineHeight: "24px",
                letterSpacing: "0px",
                verticalAlign: "middle"
              }}
            >
              View more →
            </Link>
          )}
        </div>

        {/* Article cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((article) => (
            <Link 
              key={article.id} 
              href={article.href} 
              className="flex flex-col group cursor-pointer"
            >
              <article className="flex flex-col h-full">
                {/* Image */}
                <div 
                  className="relative overflow-hidden mb-5 bg-[#f0f0f0] rounded-sm"
                  style={{
                    width: "100%",
                    maxWidth: "425.33px",
                    aspectRatio: "16/10"
                  }}
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                {/* Meta: tag + date */}
                <div className="flex items-center gap-3.5 mb-3.5">
                  {showTag && (
                    <span 
                      className="text-[#ED1B24] font-medium uppercase bg-[#FDE8E9] align-middle"
                      style={{
                        width: "max-content",
                        minWidth: "77.77px",
                        height: "23px",
                        padding: "4px 8px",
                        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                        fontSize: "10px",
                        fontWeight: 500,
                        lineHeight: "15px",
                        letterSpacing: "1px",
                        verticalAlign: "middle",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      {article.tag}
                    </span>
                  )}
                  <span 
                    className="text-[#6F6F6F] uppercase align-middle"
                    style={{
                      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                      fontSize: "10px",
                      fontWeight: 500,
                      lineHeight: "15px",
                      letterSpacing: "0px",
                      verticalAlign: "middle"
                    }}
                  >
                    {article.date}
                  </span>
                </div>

              <h3 
                className="text-[#040404] mb-4 flex-1 text-[18px] md:text-[22px] lg:text-[24px] font-medium leading-[1.25] w-full max-w-[425.33px] min-h-0 md:min-h-[96px]" 
              >
                {article.title}
              </h3>

                {/* Link Label (Visual only) */}
                <div
                  className="text-[#ED1B24] font-medium hover:opacity-70 transition-opacity self-start flex items-center align-middle"
                  style={{
                    width: "max-content",
                    height: "24px",
                    gap: "8px",
                    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                    fontSize: "16px",
                    fontWeight: 500,
                    lineHeight: "24px",
                    letterSpacing: "0px",
                    verticalAlign: "middle"
                  }}
                >
                  <span>{article.linkLabel}</span>
                  <span>→</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
