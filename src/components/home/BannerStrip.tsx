import React from "react";

export default function BannerStrip() {
  return (
    <div
      className="w-full flex items-center justify-between px-10 lg:px-20"
      style={{
        height: "76px",
        background: "radial-gradient(55.96% 278.8% at 37.85% 50%, #ED1B24 0%, #040404 100%)",
      }}
    >
      {/* Left text */}
      <p
        className="text-white"
        style={{
          fontSize: "clamp(14px, 1.2vw, 22px)",
          fontWeight: 400,
          letterSpacing: "-0.05em",
        }}
      >
        From fragmented layers to unified identity security
      </p>

      {/* Right — logo lockup */}
      <div className="flex flex-col items-end gap-0.5">
        <span
          className="text-white uppercase"
          style={{
            fontSize: "10px",
            letterSpacing: "0.08em",
            opacity: 0.7,
          }}
        >
          Powered by
        </span>
        {/* Inline garnet logo mark */}
        <div className="flex items-center gap-1.5">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="20" height="20" rx="3" fill="white" fillOpacity="0.15" />
            <path d="M5 14L10 7L15 14" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7.5 11.5h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span
            className="text-white font-medium"
            style={{ fontSize: "14px", letterSpacing: "-0.05em" }}
          >
            garnet
          </span>
        </div>
      </div>
    </div>
  );
}
