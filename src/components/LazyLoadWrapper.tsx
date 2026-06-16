// components/LazyLoadWrapper.tsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function LazyLoadWrapper({
  children,
  placeholderHeight = "100px"
}: {
  children: React.ReactNode,
  placeholderHeight?: string
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} style={{ minHeight: isVisible ? "auto" : placeholderHeight }}>{isVisible ? children : null}</div>;
}
