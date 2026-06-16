"use client";
import Link from "next/link";
import Image from "next/image";
import Container from "../Container/Container";

const HN = `"Helvetica Neue", Helvetica, Arial, sans-serif`;

const articles = [
  {
    id: "article-1",
    tag: "RESEARCH",
    date: "OCT 24, 2026",
    title: "Rethinking Identity Security in Fragmented Enterprise Environments",
    linkLabel: "Explore Insights",
    href: "#",
    image: "/home/Intell/Intelligence-one.svg",
  },
  {
    id: "article-2",
    tag: "WHITE PAPER",
    date: "MAR 18, 2026",
    title: "The Unified Identity Platform: From Fragmentation to Control",
    linkLabel: "Download Whitepaper",
    href: "#",
    image: "/home/Intell/Intelligence-two.svg",
  },
  {
    id: "article-3",
    tag: "COMPANY",
    date: "SEP 28, 2026",
    title: "Garnet Advances Identity Intelligence for Modern Enterprise Security",
    linkLabel: "Read Announcement",
    href: "#",
    image: "/home/Intell/Intelligence-three.svg",
  },
];

export default function InsightsSection() {
  return (
    <Container withGrid pt pb>
      <section
        style={{
          fontFamily: HN,
          background: "#ffffff",
          paddingTop: "72px",
          paddingBottom: "72px",
        }}
      >
        {/* ── Header row ── */}
        <div className="insights-header">
          <h2 className="insights-heading">Identity Intelligence</h2>
          <Link href="#" className="insights-viewmore">
            View more →
          </Link>
        </div>

        {/* ── Article cards grid ── */}
        <div className="insights-grid">
          {articles.map((article) => (
            <article key={article.id} id={article.id} className="insights-card">
              {/* Image */}
              <div className="insights-card__image-wrap">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="insights-card__image"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Meta: tag + date */}
              <div className="insights-card__meta">
                <span className="insights-card__tag">{article.tag}</span>
                <span className="insights-card__date">{article.date}</span>
              </div>

              {/* Title */}
              <h3 className="insights-card__title">{article.title}</h3>

              {/* Link */}
              <Link href={article.href} className="insights-card__link">
                {article.linkLabel} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <style>{`
        /* ── Header ── */
        .insights-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 32px;
          gap: 16px;
        }

        .insights-heading {
          font-family: ${HN};
          font-weight: 400;
          font-size: clamp(28px, 3.5vw, 48px);
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: #040404;
          margin: 0;
        }

        .insights-viewmore {
          font-family: ${HN};
          font-weight: 300;
          font-size: 16px;
          letter-spacing: -0.02em;
          color: #ED1B24;
          text-decoration: none;
          white-space: nowrap;
          transition: opacity 0.2s ease;
          flex-shrink: 0;
        }
        .insights-viewmore:hover { opacity: 0.7; }

        /* ── Grid ── */
        .insights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        /* ── Card ── */
        .insights-card {
          display: flex;
          flex-direction: column;
          gap: 0;
          background: #ffffff;
        }

        /* ── Image ── */
        .insights-card__image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          margin-bottom: 20px;
          background: #f0f0f0;
        }

        .insights-card__image {
          object-fit: cover;
          transition: transform 0.45s ease;
        }
        .insights-card:hover .insights-card__image {
          transform: scale(1.04);
        }

        /* ── Meta row ── */
        .insights-card__meta {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 14px;
        }

        .insights-card__tag {
          font-family: ${HN};
          font-weight: 400;
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #ED1B24;
          background: rgba(237, 27, 36, 0.08);
          padding: 3px 8px;
          border-radius: 2px;
          line-height: 1.6;
        }

        .insights-card__date {
          font-family: ${HN};
          font-weight: 300;
          font-size: 13px;
          letter-spacing: -0.01em;
          color: #6F6F6F;
        }

        /* ── Title ── */
        .insights-card__title {
          font-family: ${HN};
          font-weight: 500;
          font-size: clamp(18px, 1.6vw, 26px);
          line-height: 1.25;
          letter-spacing: -0.03em;
          color: #040404;
          margin: 0 0 18px 0;
          flex: 1;
        }

        /* ── Link ── */
        .insights-card__link {
          font-family: ${HN};
          font-weight: 400;
          font-size: 15px;
          letter-spacing: -0.02em;
          color: #ED1B24;
          text-decoration: none;
          transition: opacity 0.2s ease;
          align-self: flex-start;
        }
        .insights-card__link:hover { opacity: 0.7; }

        /* ── Responsive ── */
        @media (max-width: 900px) {
          .insights-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 580px) {
          .insights-grid {
            grid-template-columns: 1fr;
          }
          .insights-heading {
            font-size: clamp(24px, 6vw, 36px);
          }
        }
      `}</style>
    </Container>
  );
}
