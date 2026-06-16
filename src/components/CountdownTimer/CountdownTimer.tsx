"use client";

import React, { useState, useEffect, Fragment } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 28, hours: 14, minutes: 27, seconds: 52 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Set a target date (e.g., 28 days, 14 hours from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 28);
    targetDate.setHours(targetDate.getHours() + 14);
    targetDate.setMinutes(targetDate.getMinutes() + 27);
    targetDate.setSeconds(targetDate.getSeconds() + 52);

    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date();
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isMounted) {
    // Render initial state to prevent hydration mismatch, but it will be static until mounted
    return null;
  }

  const timeBlocks = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center justify-center gap-4 md:gap-6 lg:gap-8 mt-16">
      {timeBlocks.map((block, index) => (
        <React.Fragment key={block.label}>
          <div className="w-[80px] h-[80px] md:w-[110px] md:h-[110px] bg-[#0A0000] border border-[#ED1B24]/30 rounded-xl flex flex-col items-center justify-center shadow-[0_0_15px_rgba(237,27,36,0.15)]">
            <span className="text-white text-3xl md:text-[44px] font-medium leading-none mb-2">
              {block.value.toString().padStart(2, '0')}
            </span>
            <span className="text-[#ED1B24] text-[10px] md:text-[13px] font-medium tracking-wide uppercase">
              {block.label}
            </span>
          </div>
          {index < timeBlocks.length - 1 && (
            <div className="hidden md:flex flex-col gap-3">
              <div className="w-1.5 h-1.5 bg-[#ED1B24] rounded-full shadow-[0_0_8px_rgba(237,27,36,0.8)]"></div>
              <div className="w-1.5 h-1.5 bg-[#ED1B24] rounded-full shadow-[0_0_8px_rgba(237,27,36,0.8)]"></div>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
