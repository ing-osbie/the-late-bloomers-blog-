"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { COMPANY_INFO, CORE_VALUES, CoreValue } from "@/data/networkData";

const BACKGROUND_IMAGES = [
  "/images/about-bg-1.jpeg",
  "/images/about-bg-2.jpeg",
  "/images/about-bg-3.jpeg",
  "/images/about-bg-4.jpeg",
  "/images/about-bg-5.jpeg",
];

// Single Core Value typography item with typewriter effect & slide-from-right bounce
function CoreValueItem({
  val,
  index,
  isVisible,
}: {
  val: CoreValue;
  index: number;
  isVisible: boolean;
}) {
  const [displayedTitle, setDisplayedTitle] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);

  useEffect(() => {
    if (!isVisible) {
      setDisplayedTitle("");
      setIsTypingDone(false);
      return;
    }

    setDisplayedTitle("");
    setIsTypingDone(false);

    let charIndex = 0;
    let timer: NodeJS.Timeout;
    const startDelay = 100 + index * 160;

    const timeout = setTimeout(() => {
      timer = setInterval(() => {
        if (charIndex <= val.title.length) {
          setDisplayedTitle(val.title.slice(0, charIndex));
          charIndex++;
        } else {
          setIsTypingDone(true);
          clearInterval(timer);
        }
      }, 35);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      clearInterval(timer);
    };
  }, [isVisible, val.title, index]);

  return (
    <div
      style={{
        animation: isVisible
          ? `slideRightBounce 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) ${
              0.08 + index * 0.12
            }s both`
          : "none",
      }}
      className="space-y-3 cursor-default"
    >
      <div className="flex items-baseline gap-3">
        <span className="text-sm font-black font-mono text-emerald-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          0{val.number}
        </span>
        <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] inline-flex items-center min-h-[32px]">
          <span>{displayedTitle}</span>
          {isVisible && !isTypingDone && (
            <span className="inline-block w-1.5 h-5 ml-1 bg-emerald-400 animate-pulse" />
          )}
        </h4>
      </div>
      <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-normal drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
        {val.description}
      </p>
    </div>
  );
}

export default function AboutSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isValuesVisible, setIsValuesVisible] = useState(false);
  const valuesSectionRef = useRef<HTMLDivElement>(null);

  // Background rotates quietly every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  // Trigger animations automatically whenever the Core Values section is visited or scrolled into viewport
  useEffect(() => {
    const el = valuesSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsValuesVisible(true);
          } else {
            // Reset when leaving so returning/visiting plays animations fresh
            setIsValuesVisible(false);
          }
        });
      },
      { threshold: 0.08, rootMargin: "80px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="w-full relative">
      {/* Keyframe animation for slide-right with physical spring bounce */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes slideRightBounce {
              0% {
                opacity: 0;
                transform: translateX(140px);
              }
              60% {
                opacity: 1;
                transform: translateX(-15px);
              }
              80% {
                transform: translateX(8px);
              }
              92% {
                transform: translateX(-2px);
              }
              100% {
                opacity: 1;
                transform: translateX(0);
              }
            }
          `,
        }}
      />

      {/* Scrollable Section with Sticky Full-Screen Background */}
      <div className="relative w-full">
        {/* Sticky Background Layer - Stays pinned on screen while user scrolls */}
        <div className="sticky top-0 h-screen w-full overflow-hidden -mb-[100vh] z-0 bg-gray-950">
          {BACKGROUND_IMAGES.map((src, idx) => {
            const isActive = idx === currentImageIndex;
            return (
              <div
                key={src}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={src}
                  alt="The Late Bloomers Network"
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className={`object-cover object-top origin-top transition-transform duration-[7000ms] ease-out ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                />
              </div>
            );
          })}

          {/* Balanced background gradient overlay ensuring effortless text legibility while keeping photos visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60" />
        </div>

        {/* Foreground Content - Completely open, unconfined, flowing naturally without boxes */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-10 lg:px-16 py-24 sm:py-32 lg:py-40 text-white space-y-20 sm:space-y-28">
          {/* INTRODUCTION & CORPORATE IDENTITY */}
          <div className="space-y-6">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-emerald-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              INTRODUCTION &amp; CORPORATE IDENTITY
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.14] drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]">
              Building initiatives that create lasting value across Africa.
            </h2>
            <p className="text-base sm:text-xl text-gray-100 leading-relaxed font-normal max-w-4xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {COMPANY_INFO.intro}
            </p>
          </div>

          {/* OUR STORY & EVOLUTION */}
          <div className="pt-12 sm:pt-16 space-y-8">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-emerald-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              OUR STORY &amp; EVOLUTION
            </p>
            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]">
              From Entertainment to an Institutional Corporate Network
            </h3>

            <div className="space-y-6 text-gray-100 text-base sm:text-lg lg:text-xl leading-relaxed font-normal max-w-4xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {COMPANY_INFO.story.map((paragraph, index) => (
                <p key={index} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Section with WhatsApp Image 2026-10-30 at 13.12.34 (1).jpeg Background */}
      <div
        id="values"
        ref={valuesSectionRef}
        className="relative z-20 w-full overflow-hidden bg-gray-950 py-24 sm:py-32 border-t border-white/10"
      >
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/core-values-bg.jpeg"
            alt="The Late Bloomers Network Core Values"
            fill
            sizes="100vw"
            className="object-cover object-top origin-top"
          />
          {/* Dark overlay for contrast and effortless reading */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-black/90" />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Content Container - Open text layout (no boxes, no logo icons) */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-white">
          <div className="mb-14 max-w-3xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-emerald-400 mb-3 drop-shadow">
              Guiding Principles
            </p>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
              Our 8 Core Values
            </h3>
            <p className="text-base sm:text-lg text-gray-200 mt-3 leading-relaxed drop-shadow">
              The fundamental beliefs that steer our decisions, partnerships, and operations across Africa and internationally.
            </p>
          </div>

          {/* 8 Core Values - Pure Typography with Slide-Right Bounce & Typing Animation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
            {CORE_VALUES.map((val, idx) => (
              <CoreValueItem
                key={val.number}
                val={val}
                index={idx}
                isVisible={isValuesVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
