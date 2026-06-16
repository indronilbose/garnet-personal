"use client";
import Image from "next/image";
import Container from "../Container/Container";

const HN = `"Helvetica Neue", Helvetica, Arial, sans-serif`;

export default function CTASection() {
  return (
    <section
      style={{
        width: "100%",
        background: "#ffffff",
        padding: "0 0",
      }}
    >
      <Container withGrid noPadding pb pt>
        <div className="cta-banner">

          {/* ── Desktop image (hidden on mobile) ── */}
          <Image
            src="/home/jumbotron.webp"
            alt="See Garnet In Action"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1280px"
            className="cta-banner__img cta-banner__img--desktop"
          />

          {/* ── Mobile image (hidden on desktop) ── */}
          <Image
            src="/home/jumbotron.webp"
            alt="See Garnet In Action"
            fill
            priority
            sizes="100vw"
            className="cta-banner__img cta-banner__img--mobile"
          />

          {/* ── Desktop overlay: button only (hidden on mobile) ── */}
          <div className="cta-overlay">
            <button className="cta-btn" type="button" aria-label="Pick a slot">
              <svg
                width="16"
                height="16"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="cta-btn__icon"
              >
                <rect x="2" y="3" width="14" height="13" rx="2" stroke="#ED1B24" strokeWidth="1.5" />
                <line x1="2" y1="7" x2="16" y2="7" stroke="#ED1B24" strokeWidth="1.5" />
                <line x1="6" y1="1" x2="6" y2="5" stroke="#ED1B24" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="12" y1="1" x2="12" y2="5" stroke="#ED1B24" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="5" y="10" width="3" height="3" rx="0.5" fill="#ED1B24" />
              </svg>
              Pick A Slot
            </button>
          </div>

          {/* ── Mobile overlay: title + subtitle + button (hidden on desktop) ── */}
          <div className="cta-mobile-overlay">
            <div className="cta-text-block">
              <h2 className="cta-mobile-title">See Garnet In Action</h2>
              <p className="cta-mobile-sub">
                Schedule A Walkthrough <br /> Of Visibility, Control,<br /> And Automation In One <br />Platform.
              </p>
            </div>
            <button className="cta-btn cta-btn--mobile" type="button" aria-label="Pick a slot">
              <svg
                width="16"
                height="16"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="cta-btn__icon"
              >
                <rect x="2" y="3" width="14" height="13" rx="2" stroke="#ED1B24" strokeWidth="1.5" />
                <line x1="2" y1="7" x2="16" y2="7" stroke="#ED1B24" strokeWidth="1.5" />
                <line x1="6" y1="1" x2="6" y2="5" stroke="#ED1B24" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="12" y1="1" x2="12" y2="5" stroke="#ED1B24" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="5" y="10" width="3" height="3" rx="0.5" fill="#ED1B24" />
              </svg>
              Pick A Slot
            </button>
          </div>

        </div>
      </Container>

      <style>{`
        /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
           DESKTOP CSS — NOT MODIFIED, exactly as before
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

        .cta-banner {
          position: relative;
          width: 100%;
          aspect-ratio: 1440 / 306;
          overflow: hidden;
          min-height: 180px;
        }

        .cta-banner__img {
          object-fit: cover;
          object-position: center center;
        }

        .cta-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: flex-end;
          padding: 0 0 clamp(20px, 7%, 52px) clamp(20px, 8%, 90px);
          z-index: 10;
          pointer-events: none;
        }

        .cta-btn {
          pointer-events: all;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #040404;
          color: #ffffff;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-family: ${HN};
          font-weight: 400;
          font-size: clamp(12px, 1vw, 15px);
          letter-spacing: -0.02em;
          padding: clamp(8px, 1.2vw, 13px) clamp(14px, 1.8vw, 22px);
          transition: opacity 0.2s ease, transform 0.15s ease;
          white-space: nowrap;
        }
        .cta-btn:hover {
          opacity: 0.85;
          transform: translateY(-1px);
        }

        .cta-btn__icon {
          flex-shrink: 0;
          width: clamp(12px, 1vw, 16px);
          height: clamp(12px, 1vw, 16px);
        }

        @media (max-width: 768px) {
          .cta-banner {
            aspect-ratio: 4 / 3;
            min-height: unset;
          }
          .cta-banner__img {
            object-position: 30% center;
          }
          .cta-overlay {
            align-items: flex-end;
            padding: 0 20px 24px 20px;
          }
        }

        @media (max-width: 480px) {
          .cta-banner {
            aspect-ratio: 3 / 4;
          }
          .cta-banner__img {
            object-position: 25% center;
          }
        }

        /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
           NEW RULES ONLY — image swap + mobile overlay
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

        /* Hide mobile pieces on desktop */
        .cta-banner__img--mobile { display: none; }
        .cta-mobile-overlay      { display: none; }

        /* Desktop: keep original image visible */
        .cta-banner__img--desktop { display: block; }

        @media (max-width: 768px) {
          /* Swap images */
          .cta-banner__img--desktop { display: none; }
          .cta-banner__img--mobile  {
            display: block;
            object-fit: cover;
           object-position:69%
           }

          /* Fix banner height to match portrait CTA.png naturally */
          .cta-banner {
            aspect-ratio: 390 / 500;
          }

          /* Hide desktop overlay on mobile */
          .cta-overlay { display: none; }

          /* Show mobile text + button overlay */
          .cta-mobile-overlay {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-end;
            gap: 10px;
            position: absolute;
            inset: 0;
            padding: 0 24px 36px 24px;
            z-index: 10;
            pointer-events: none;
          }

          .cta-mobile-title {
            font-family: ${HN};
            font-size: clamp(24px, 6.5vw, 34px);
            font-weight: 500;
            color: #ffffff;
            letter-spacing: -0.03em;
            line-height: 1.15;
            margin: 0;
          }

          .cta-mobile-sub {
            font-family: ${HN};
            font-size: clamp(12px, 3.2vw, 15px);
            font-weight: 400;
            color: rgba(255, 255, 255, 0.85);
            letter-spacing: -0.01em;
            line-height: 1.5;
            margin: 0 0 6px;
            max-width: 300px;
          }

          .cta-btn--mobile {
            pointer-events: all;
            font-size: 13px;
            padding: 10px 18px;
          }
          .cta-text-block {
          margin-bottom: 90%;
          }

          .cta-btn--mobile .cta-btn__icon {
            width: 12px;
            height: 12px;
          }
        }

        @media (max-width: 480px) {
          .cta-banner {
            aspect-ratio: 390 / 520;
          }
          .cta-mobile-overlay {
            padding: 0 20px 28px 20px;
          }
        }
      `}</style>
    </section>
  );
}