"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import Container from "../Container/Container";
import { SecondaryButton } from "@/components/buttons/SecondaryButton";

// Format seconds → M:SS
function formatTime(secs: number) {
  if (!secs || isNaN(secs)) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

interface VideoSectionProps {
  heading?: string;
  description?: string;
  buttontext?: string;
  buttonlink?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
}

export default function VideoSection({
  heading = "From Fragmented Identity Systems To Unified Control",
  description = "Gain Continuous Visibility, Enforce Least Privilege, And Secure Every Identity — Across Humans, Machines And AI.",
  buttontext = "Watch The Video",
  buttonlink = "#",
  videoUrl = "/home/garnet-video.mp4",
  thumbnailUrl = "/home/home-video.webp",
}: VideoSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Auto-hide controls after 3s of inactivity
  const resetHideTimer = useCallback(() => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowControls(false), 3000);
  }, []);

  // Show controls briefly when play starts
  useEffect(() => {
    if (isPlaying) resetHideTimer();
    else { clearTimeout(hideTimer.current); setShowControls(true); }
    return () => clearTimeout(hideTimer.current);
  }, [isPlaying, resetHideTimer]);

  // Track fullscreen change
  useEffect(() => {
    const onFS = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFS);
    return () => document.removeEventListener("fullscreenchange", onFS);
  }, []);

  const handleToggle = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsPlaying((p) => !p);
    resetHideTimer();
  }, [resetHideTimer]);

  const handleEnded = useCallback(() => {
    setIsPlaying(false);
    setCurrentTime(0);
  }, []);

  // Smooth progress tracking via requestAnimationFrame on the native video element
  useEffect(() => {
    let animationFrameId: number;

    const trackProgress = () => {
      const video = videoRef.current;
      if (video) {
        setCurrentTime(video.currentTime);
        if (video.duration && video.duration !== duration) {
          setDuration(video.duration);
        }
      }
      if (isPlaying) {
        animationFrameId = requestAnimationFrame(trackProgress);
      }
    };

    if (isPlaying) {
      animationFrameId = requestAnimationFrame(trackProgress);
    } else {
      trackProgress();
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, duration]);

  // Seek on progress bar click
  const handleSeek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const video = videoRef.current;
    if (video) {
      video.currentTime = ratio * duration;
      setCurrentTime(video.currentTime);
    }
  }, [duration]);

  // Play/pause sync with native video element
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  }, [isPlaying]);

  // Fullscreen toggle
  const handleFullscreen = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <section className="bg-white">
      <Container withGrid noPadding pt pb>
        <div className="flex flex-col lg:flex-row lg:min-h-[460px] md:py-10">

          {/* ── Left Content ── */}
          <div className="lg:flex-[4] flex flex-col justify-center px-6 md:px-12 xl:px-[80px] py-16 bg-[#FAFAFA]">
            <h2
              className="mb-6 capitalize text-[28px] md:text-[32px] lg:text-[40px] w-full max-w-[517px] min-h-0 md:min-h-[98px]"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontWeight: 500,
                lineHeight: "100%",
                letterSpacing: "-0.05em",
                color: "var(--color-background)",
              }}
            >
              {heading}
            </h2>

            <p
              className="mb-10 capitalize text-[18px] md:text-[22px] lg:text-[24px] w-full max-w-[495px] min-h-0 md:min-h-[87px]"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontWeight: 400,
                lineHeight: "1.2",
                letterSpacing: "-0.05em",
                color: "var(--color-text-muted)",
              }}
            >
              {description}
            </p>

            <SecondaryButton
              name={buttontext}
              url={buttonlink}
              icon={
                <img
                  src="/home/youtube-icon.svg"
                  alt="Youtube"
                  style={{ width: "13.33px", height: "13.33px" }}
                  className="flex-shrink-0"
                />
              }
            />
          </div>

          {/* ── Right Video / Image ── */}
          <div
            ref={containerRef}
            className="lg:flex-[6] relative overflow-hidden w-full aspect-video bg-black cursor-pointer"
            onClick={handleToggle}
            onMouseMove={isPlaying ? resetHideTimer : undefined}
          >
            {/* Thumbnail */}
            <div
              className={`absolute inset-0 z-10 transition-opacity duration-700 ${isPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
            >
              <Image
                src={thumbnailUrl}
                alt="Garnet product demonstration"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
              {/* Lens flare */}
              <div className="absolute top-[35%] left-[-10%] w-[120%] h-[1px] bg-[#ED1B24] blur-[30px] rotate-[15deg] pointer-events-none z-10 opacity-70" />
              <div className="absolute top-[35%] left-[65%] w-[80px] h-[80px] bg-[#ED1B24] blur-[40px] rounded-full pointer-events-none z-10 opacity-40" />
              {/* Dark gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(90deg, rgba(4,4,4,0.4) 0%, transparent 40%, transparent 60%, rgba(4,4,4,0.2) 100%)" }}
              />
            </div>

            {/* Native HTML5 video — works even when the server lacks Accept-Ranges support */}
            <video
              ref={videoRef}
              src={videoUrl}
              preload="auto"
              playsInline
              onEnded={handleEnded}
              onLoadedMetadata={() => {
                if (videoRef.current) setDuration(videoRef.current.duration);
              }}
              className="absolute inset-0 w-full h-full object-contain z-0"
            />

            {/* ── Interaction overlay (z-20) ── */}
            <div
              className="absolute inset-0 z-20 flex flex-col justify-between"
            >
              {/* Centre play / pause button */}
              <div className="flex-1 flex items-center justify-center">
                <div
                  className={`relative grid place-items-center transition-all duration-300 ${showControls ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
                    }`}
                >
                  {/* Pulse ring (only when paused) */}
                  {!isPlaying && (
                    <div
                      className="col-start-1 row-start-1 rounded-full w-[70px] h-[70px] sm:w-[85px] sm:h-[85px] md:w-[100px] md:h-[100px] animate-pulse-ring"
                      style={{ border: "2px solid rgba(255,255,255,0.3)" }}
                    />
                  )}

                  <button
                    className="col-start-1 row-start-1 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-md shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-110 w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] md:w-[82px] md:h-[82px]"
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                    onClick={handleToggle}
                  >
                    {isPlaying ? (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" viewBox="0 0 24 24" fill="none">
                        <rect x="6" y="4" width="4" height="16" fill="#ED1B24" />
                        <rect x="14" y="4" width="4" height="16" fill="#ED1B24" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 ml-1" viewBox="0 0 24 24" fill="none">
                        <path d="M8 5V19L19 12L8 5Z" fill="#ED1B24" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* ── Bottom Controls Bar ── */}
              <div
                className={`transition-all duration-300 px-3 pb-3 sm:px-4 sm:pb-4 ${isPlaying
                    ? showControls ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
                    : "opacity-0 pointer-events-none"
                  }`}
              >
                {/* Gradient scrim behind controls */}
                <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)" }}
                />

                <div className="relative flex items-center gap-2 sm:gap-3">
                  {/* Small play/pause toggle */}
                  <button
                    onClick={handleToggle}
                    className="flex-shrink-0 text-white hover:text-red-500 transition-colors"
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="6" y="4" width="4" height="16" />
                        <rect x="14" y="4" width="4" height="16" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5V19L19 12L8 5Z" />
                      </svg>
                    )}
                  </button>

                  {/* Time */}
                  <span className="flex-shrink-0 text-white text-[10px] sm:text-xs tabular-nums select-none">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>

                  {/* Progress bar */}
                  <div
                    className="flex-1 relative h-1 sm:h-1.5 bg-white/30 rounded-full cursor-pointer group/bar"
                    onClick={handleSeek}
                  >
                    {/* Filled */}
                    <div
                      className="absolute left-0 top-0 h-full bg-[#ED1B24] rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                    {/* Scrub handle */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md opacity-0 group-hover/bar:opacity-100 transition-opacity"
                      style={{ left: `calc(${progress}% - 6px)` }}
                    />
                  </div>

                  {/* Fullscreen button */}
                  <button
                    onClick={handleFullscreen}
                    className="flex-shrink-0 text-white hover:text-red-500 transition-colors"
                    aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                  >
                    {isFullscreen ? (
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M8 3v3a2 2 0 01-2 2H3m18 0h-3a2 2 0 01-2-2V3m0 18v-3a2 2 0 012-2h3M3 16h3a2 2 0 012 2v3" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Tech dots (thumbnail only) */}
            {!isPlaying && (
              <div
                className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-10 md:right-10 grid grid-cols-4 gap-1 sm:gap-1.5 pointer-events-none z-30 opacity-40"
                aria-hidden="true"
              >
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/60" />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
