"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface TOCItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TOCItem[];
  contactText: string;
  contactEmail?: string;
  contactUrl?: string;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({
  items,
  contactText,
  contactEmail = "sales@garnet.security",
  contactUrl = "https://garnet.security",
}) => {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      // 120px header + 40px buffer
      const scrollPosition = window.scrollY + 160;

      let currentActiveId = items[0]?.id || "";
      for (const item of items) {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          const absoluteTop = rect.top + window.scrollY;
          if (scrollPosition >= absoluteTop) {
            currentActiveId = item.id;
          }
        }
      }
      setActiveId(currentActiveId);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run immediately
    handleScroll();
    
    // Fallback for late-loading images/layouts
    const timer = setTimeout(handleScroll, 200);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, [items]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const rect = element.getBoundingClientRect();
      const absoluteTop = rect.top + window.scrollY;
      const offsetPosition = absoluteTop - 120; // clear fixed header

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      // Update URL hash without causing a page jump
      window.history.pushState(null, "", `#${id}`);
      setActiveId(id);
    }
  };

  return (
    <aside className="lg:w-[240px] flex-shrink-0 lg:sticky lg:top-[120px] self-start z-20">
      <div className="text-[11px] font-semibold tracking-[0.15em] uppercase text-primary mb-4">
        Contents
      </div>
      <ul className="border-l-2 border-border space-y-0">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`block py-[7px] px-[14px] -ml-[2px] border-l-2 text-[13px] md:text-[14px] font-helvetica transition-all duration-150 leading-[1.4] ${
                  isActive
                    ? "border-l-primary text-primary font-medium"
                    : "border-l-transparent text-[#6F6F6F] font-normal hover:text-primary hover:border-l-primary"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 bg-[#FDF2F2] rounded-lg p-5">
        <p className="text-[13px] text-[#6F6F6F] leading-[1.6] mb-2 font-helvetica font-normal">
          {contactText}
        </p>
        <a
          href={`mailto:${contactEmail}`}
          className="text-primary text-[14px] font-medium hover:underline block font-helvetica"
        >
          {contactEmail}
        </a>
        <a
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary text-[14px] font-medium hover:underline block mt-2 font-helvetica"
        >
          {contactUrl.replace(/^https?:\/\//, "")}
        </a>
      </div>
    </aside>
  );
};

export default TableOfContents;
