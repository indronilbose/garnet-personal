"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CareerBanner() {
  return (
    <section
      id="career-banner"
      className="relative w-full overflow-hidden"
      style={{ height: "clamp(380px, 48vw, 640px)" }}
    >
      <Image
        src="/about-us/about-Banner.png"
        alt="Careers At Garnet. Build The Future Of Identity Security."
        fill
        priority
        className="object-cover"
        style={{ objectPosition: "center center" }}
        sizes="100vw"
      />

      <div className="absolute inset-0 z-10" style={{ pointerEvents: "none" }}>
        <div
          className="
            absolute pointer-events-auto
            max-[1024px]:!left-9          max-[1024px]:!max-w-[600px]
            max-[768px]:!left-5           max-[768px]:!right-5
            max-[768px]:![top:90px]       max-[768px]:!max-w-[calc(100%-40px)]
            max-[480px]:!left-4           max-[480px]:!right-4
            max-[480px]:![top:80px]       max-[480px]:!max-w-[calc(100%-32px)]
          "
          style={{
            left: "clamp(40px, 8.6vw, 155px)",
            top: "clamp(110px, 12vw, 190px)",
            maxWidth: "clamp(300px, 48vw, 786px)",
          }}
        >
          <h1
            className="text-white"
            style={{
              fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
              fontWeight: 500,
              fontSize: "clamp(22px, 3.0vw, 35px)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Careers At Garnet. Build The Future Of <br /> Identity Security.
          </h1>

          <p
            style={{
              fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
              fontWeight: 400,
              fontSize: "clamp(16px, 1.4vw, 20px)",
              lineHeight: 1.4,
              letterSpacing: "-0.02em",
              color: "rgba(255,255,255,0.7)",
              marginTop: "clamp(12px, 1.2vw, 22px)",
              marginBottom: 0,
            }}
          >
            Work On What Matters. Secure What's Next. Join Garnet And Be Part Of
            A Team That's Redefining How Organizations Manage Identity, Access,
            And Security In A Cloud-First World.
          </p>

          <div
            className="flex items-center flex-wrap"
            style={{ marginTop: "clamp(16px, 1.8vw, 30px)" }}
          >
            <Link
              href="#"
              className="flex items-center gap-2 text-white rounded-md transition-all duration-200 hover:opacity-90"
              style={{
                fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif",
                background: "#ED1B24",
                fontSize: "clamp(14px, 0.9vw, 16px)",
                fontWeight: 400,
                letterSpacing: "-0.05em",
                padding: "clamp(8px, 0.6vw, 10px) clamp(16px, 1.5vw, 20px)",
                borderRadius: "6px",
                textDecoration: "none",
              }}
            >
              Join Our Team
              <span
                className="flex items-center justify-center rounded-sm"
                style={{
                  width: 18,
                  height: 18,
                  background: "rgba(255,255,255,0.2)",
                  flexShrink: 0,
                }}
              >
                <Plus className="w-2.5 h-2.5 text-white stroke-[3px]" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <button
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "clamp(20px, 2.5vw, 40px)",
          bottom: "clamp(20px, 3vw, 50px)",
          width: 28,
          height: 28,
          borderRadius: 6,
          background: "rgba(20,20,20,0.6)",
          backdropFilter: "blur(6px)",
          border: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          cursor: "pointer",
          zIndex: 20,
        }}
      >
        {[0, 1, 2].map((i) => (
          <svg key={i} width="10" height="6" viewBox="0 0 12 7" fill="none">
            <path
              d="M1 1L6 6L11 1"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </button>
    </section>
  );
}