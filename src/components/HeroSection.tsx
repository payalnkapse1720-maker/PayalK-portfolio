"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { heroContent, HeroCardData } from "@/content/hero";
import { useIntroReady } from "@/components/IntroProvider";

interface MagneticButtonProps {
  href: string;
  download?: string;
  className?: string;
  style?: React.CSSProperties;
  hoverStyle?: {
    backgroundColor?: string;
    boxShadow?: string;
  };
  defaultStyle?: {
    backgroundColor?: string;
    boxShadow?: string;
  };
  shouldReduceMotion: boolean;
  children: React.ReactNode;
}

function MagneticButton({
  href,
  download,
  className = "",
  style,
  hoverStyle,
  defaultStyle,
  shouldReduceMotion,
  children,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const pullX = useMotionValue(0);
  const pullY = useMotionValue(0);
  const springX = useSpring(pullX, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(pullY, { stiffness: 260, damping: 20, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    // Magnetic pull up to 8px toward cursor
    const maxPull = 8;
    const clampedX = Math.max(-maxPull, Math.min(maxPull, dx * 0.22));
    const clampedY = Math.max(-maxPull, Math.min(maxPull, dy * 0.22));
    pullX.set(clampedX);
    pullY.set(clampedY);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (hoverStyle?.backgroundColor) {
      e.currentTarget.style.backgroundColor = hoverStyle.backgroundColor;
    }
    if (hoverStyle?.boxShadow) {
      e.currentTarget.style.boxShadow = hoverStyle.boxShadow;
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    pullX.set(0);
    pullY.set(0);
    if (defaultStyle?.backgroundColor) {
      e.currentTarget.style.backgroundColor = defaultStyle.backgroundColor;
    }
    if (defaultStyle?.boxShadow) {
      e.currentTarget.style.boxShadow = defaultStyle.boxShadow;
    }
  };

  return (
    <motion.a
      ref={btnRef}
      href={href}
      download={download}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
      className={className}
      style={{
        ...style,
        x: springX,
        y: springY,
      }}
    >
      {children}
    </motion.a>
  );
}

interface HeroDeckCardProps {
  card: HeroCardData;
  heroReady: boolean;
  shouldReduceMotion: boolean;
  scrollDriftX: MotionValue<number>;
  cardsScrollOpacity: MotionValue<number>;
}

function HeroDeckCard({
  card,
  heroReady,
  shouldReduceMotion,
  scrollDriftX,
  cardsScrollOpacity,
}: HeroDeckCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isElevated, setIsElevated] = useState(false);

  const isCenter = Boolean(card.isHighlight);
  const baseRotY = shouldReduceMotion ? 0 : card.index === 0 ? -4 : card.index === 2 ? 4 : 0;
  const entranceDelay = 0.8 + card.index * 0.14; // 140ms stagger

  // Depth fly-in entrance values (60px, scale 0.85, rotateX 12deg -> final state)
  const entranceOpacity = useMotionValue(0);
  const entranceY = useMotionValue(shouldReduceMotion ? 0 : 60);
  const entranceScale = useMotionValue(shouldReduceMotion ? 1 : 0.85);
  const entranceRotateX = useMotionValue(shouldReduceMotion ? 0 : 12);

  // Interactive tilt + lift springs
  const hoverY = useSpring(0, { stiffness: 300, damping: 24 });
  const tiltX = useSpring(0, { stiffness: 280, damping: 24 });
  const tiltY = useSpring(baseRotY, { stiffness: 280, damping: 24 });

  // Inner cursor highlight
  const hlX = useMotionValue(180);
  const hlY = useMotionValue(180);
  const hlOpacity = useSpring(0, { stiffness: 250, damping: 25 });
  const highlightBg = useMotionTemplate`radial-gradient(circle 220px at ${hlX}px ${hlY}px, rgba(255, 255, 255, 0.14), transparent 70%)`;

  const combinedY = useTransform([entranceY, hoverY], ([ey, hy]) => (ey as number) + (hy as number));
  const combinedRotateX = useTransform(
    [entranceRotateX, tiltX],
    ([erx, tx]) => (erx as number) + (tx as number)
  );

  useEffect(() => {
    tiltY.set(baseRotY);
  }, [baseRotY, tiltY]);

  useEffect(() => {
    if (!heroReady) return;

    if (shouldReduceMotion) {
      entranceY.set(0);
      entranceScale.set(1);
      entranceRotateX.set(0);
      const opCtrl = animate(entranceOpacity, 1, {
        duration: 0.4,
        ease: "easeOut",
      });
      return () => opCtrl.stop();
    }

    const opCtrl = animate(entranceOpacity, 1, {
      duration: 0.45,
      delay: entranceDelay,
      ease: "easeOut",
    });
    const yCtrl = animate(entranceY, 0, {
      type: "spring",
      stiffness: 190,
      damping: 22,
      mass: 0.85,
      delay: entranceDelay,
    });
    const scaleCtrl = animate(entranceScale, 1, {
      type: "spring",
      stiffness: 190,
      damping: 22,
      mass: 0.85,
      delay: entranceDelay,
    });
    const rxCtrl = animate(entranceRotateX, 0, {
      type: "spring",
      stiffness: 190,
      damping: 22,
      mass: 0.85,
      delay: entranceDelay,
    });

    return () => {
      opCtrl.stop();
      yCtrl.stop();
      scaleCtrl.stop();
      rxCtrl.stop();
    };
  }, [
    heroReady,
    shouldReduceMotion,
    entranceDelay,
    entranceOpacity,
    entranceY,
    entranceScale,
    entranceRotateX,
  ]);

  const handlePointerEnter = () => {
    setIsElevated(true);
    if (!shouldReduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      hoverY.set(-6);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    hlX.set(x);
    hlY.set(y);
    hlOpacity.set(1);

    const nx = (x - rect.width / 2) / (rect.width / 2);
    const ny = (y - rect.height / 2) / (rect.height / 2);
    const maxTilt = 6; // max 6 degrees
    tiltX.set(-ny * maxTilt);
    tiltY.set(baseRotY + nx * maxTilt);
  };

  const handlePointerLeave = () => {
    setIsElevated(false);
    hoverY.set(0);
    tiltX.set(0);
    tiltY.set(baseRotY);
    hlOpacity.set(0);
  };

  const slotLeft =
    card.index === 0
      ? "calc(50% - 1.5 * var(--card-w) + 16px)"
      : card.index === 2
        ? "calc(50% + 0.5 * var(--card-w) - 16px)"
        : "calc(50% - 0.5 * var(--card-w))";

  const zIndex = isElevated ? 50 : isCenter ? 30 : 20;

  return (
    <motion.div
      style={{
        position: "absolute",
        left: slotLeft,
        width: "var(--card-w)",
        height: "390px",
        zIndex,
        x: scrollDriftX,
        opacity: cardsScrollOpacity,
      }}
    >
      <motion.div
        ref={cardRef}
        tabIndex={0}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onFocus={() => setIsElevated(true)}
        onBlur={() => setIsElevated(false)}
        className={`hero-noscript-visible w-full h-full rounded-3xl p-6 lg:p-7 cursor-pointer select-none outline-none flex flex-col justify-between transition-[border-color,box-shadow] duration-200 ${isCenter ? "hero-glass-card-center" : "hero-glass-card"
          }`}
        style={{
          transformPerspective: 1000,
          y: combinedY,
          scale: entranceScale,
          rotateX: combinedRotateX,
          rotateY: tiltY,
          opacity: entranceOpacity,
          borderColor: isElevated
            ? "var(--hero-glass-border-hover)"
            : isCenter
              ? "#F08AA3"
              : "var(--hero-glass-border)",
          boxShadow: isElevated
            ? "var(--hero-glass-shadow-hover)"
            : isCenter
              ? "var(--hero-glass-shadow-center)"
              : "var(--hero-glass-shadow)",
        }}
      >
        {/* Moving inner highlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-3xl"
          style={{
            opacity: hlOpacity,
            background: highlightBg,
          }}
        />

        <div className="relative z-10 flex flex-col justify-between h-full w-full">
          <div>
            {/* Card Header: Icon & Badge */}
            <div className="flex items-center justify-between mb-5">
              <span
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-xs"
                style={{
                  backgroundColor: isCenter ? "var(--button)" : "rgba(255, 235, 240, 0.12)",
                  color: isCenter ? "var(--button-text)" : "var(--accent)",
                  border: isCenter ? "none" : "1px solid var(--hero-glass-border)",
                }}
              >
                <span className="material-symbols-outlined text-[28px]">{card.icon}</span>
              </span>

              <span
                className="font-label-sm text-[12px] uppercase tracking-wider px-3 py-1 rounded-full font-medium"
                style={{
                  backgroundColor: "rgba(255, 235, 240, 0.08)",
                  border: isCenter
                    ? "1px solid var(--accent)"
                    : "1px solid var(--hero-glass-border)",
                  color: "var(--chip-text)",
                }}
              >
                {card.badge}
              </span>
            </div>

            {/* Card Title & Description */}
            <h3
              className="font-headline-sm font-semibold mb-2.5 text-[22px] lg:text-[24px]"
              style={{ color: "#FFF4F6" }}
            >
              {card.title}
            </h3>
            <p
              className="font-body-sm text-[14px] leading-relaxed mb-4 font-normal"
              style={{ color: "#D1B8C0" }}
            >
              {card.description}
            </p>
          </div>

          {/* Card Tech Chips */}
          <div
            className="pt-4 flex flex-wrap gap-2 items-center"
            style={{ borderTop: "1px dashed var(--hero-glass-border)" }}
          >
            {card.chips.map((chip, chipIdx) => (
              <span
                key={chipIdx}
                className="px-2.5 py-1 rounded-md font-label-sm text-[12px] font-medium"
                style={{
                  backgroundColor: "rgba(255, 235, 240, 0.08)",
                  border: "1px solid var(--hero-glass-border)",
                  color: "var(--chip-text)",
                }}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const heroReady = useIntroReady() || shouldReduceMotion;

  // Scroll parallax across the Hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Orbs move at different speeds (0.2x to 0.5x)
  const orbLeftY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 140]);
  const orbCenterY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 240]);
  const orbRightY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 350]);

  // Cards drift apart slightly and fade to 0.4 opacity by end of Hero
  const leftCardDriftX = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -32]);
  const centerCardDriftX = useTransform(scrollYProgress, [0, 1], [0, 0]);
  const rightCardDriftX = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 32]);
  const cardsScrollOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [1, 1, 0.4]);

  const startWords = heroContent.headline.start.trim().split(" ").filter(Boolean);
  const accentWords = heroContent.headline.accent.trim().split(" ").filter(Boolean);
  const endWords = heroContent.headline.end.trim().split(" ").filter(Boolean);
  const fullHeadline = `${heroContent.headline.start}${heroContent.headline.accent}${heroContent.headline.end}`;

  // Mobile carousel order: Full-Stack (index 1) first, then Frontend (0), Backend (2)
  const mobileCards = [heroContent.cards[1], heroContent.cards[0], heroContent.cards[2]];

  const getDriftX = (index: number) => {
    if (index === 0) return leftCardDriftX;
    if (index === 2) return rightCardDriftX;
    return centerCardDriftX;
  };

  return (
    <section ref={heroRef} className="relative w-full overflow-hidden pb-20 lg:pb-32">
      <div className="max-w-[1240px] mx-auto px-6 md:px-8 pt-6 lg:pt-12">
        {/* 1. Top Meta Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={heroReady ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="hero-noscript-visible flex items-center justify-center gap-2 mb-6"
        >
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full font-label-sm text-[13px] uppercase tracking-wider shadow-xs glass"
            style={{
              color: "var(--chip-text)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />
            {heroContent.badge}
          </span>
        </motion.div>

        {/* 2. Hero Headline & Subtext */}
        <div className="max-w-4xl mx-auto text-center">
          <h1
            aria-label={fullHeadline}
            className="font-headline-lg text-[42px] md:text-[62px] lg:text-[72px] leading-[1.08] tracking-[-0.02em] font-semibold mb-6 flex flex-wrap justify-center gap-x-[0.26em] gap-y-1"
            style={{ color: "var(--text-primary)" }}
          >
            {startWords.map((word, idx) => (
              <span
                key={`s-${idx}`}
                aria-hidden="true"
                className="overflow-hidden inline-block align-bottom pb-1 -mb-1"
              >
                <motion.span
                  initial={shouldReduceMotion ? { opacity: 0 } : { y: "110%", opacity: 1 }}
                  animate={
                    heroReady
                      ? shouldReduceMotion
                        ? { opacity: 1 }
                        : { y: "0%", opacity: 1 }
                      : shouldReduceMotion
                        ? { opacity: 0 }
                        : { y: "110%", opacity: 1 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.4, ease: "easeOut" }
                      : {
                        duration: 0.7,
                        delay: 0.08 + idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }
                  }
                  className="hero-noscript-visible inline-block"
                >
                  {word}
                </motion.span>
                {" "}
              </span>
            ))}

            {/* Accent phrase with one-time 1.4s shimmer sweep after headline lands */}
            <span
              aria-hidden="true"
              className="relative inline-flex flex-wrap justify-center gap-x-[0.26em] overflow-hidden align-bottom pb-1 -mb-1 px-1 -mx-1"
            >
              {accentWords.map((word, idx) => {
                const wordIndex = startWords.length + idx;
                return (
                  <span
                    key={`a-${idx}`}
                    aria-hidden="true"
                    className="overflow-hidden inline-block align-bottom pb-1 -mb-1"
                  >
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 0 } : { y: "110%", opacity: 1 }}
                      animate={
                        heroReady
                          ? shouldReduceMotion
                            ? { opacity: 1 }
                            : { y: "0%", opacity: 1 }
                          : shouldReduceMotion
                            ? { opacity: 0 }
                            : { y: "110%", opacity: 1 }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.4, ease: "easeOut" }
                          : {
                            duration: 0.7,
                            delay: 0.08 + wordIndex * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }
                      }
                      className="hero-noscript-visible inline-block italic font-normal"
                      style={{ color: "var(--accent)" }}
                    >
                      {word}
                    </motion.span>
                    {" "}
                  </span>
                );
              })}

              {!shouldReduceMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: "-120%", opacity: 0 }}
                  animate={
                    heroReady
                      ? { x: ["-120%", "120%"], opacity: [0, 0.75, 0] }
                      : { x: "-120%", opacity: 0 }
                  }
                  transition={{
                    duration: 1.4,
                    delay: 1.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-y-0 w-2/3"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 15%, rgba(255, 244, 246, 0.55) 50%, transparent 85%)",
                  }}
                />
              )}
            </span>

            {endWords.map((word, idx) => {
              const wordIndex = startWords.length + accentWords.length + idx;
              return (
                <span
                  key={`e-${idx}`}
                  aria-hidden="true"
                  className="overflow-hidden inline-block align-bottom pb-1 -mb-1"
                >
                  <motion.span
                    initial={shouldReduceMotion ? { opacity: 0 } : { y: "110%", opacity: 1 }}
                    animate={
                      heroReady
                        ? shouldReduceMotion
                          ? { opacity: 1 }
                          : { y: "0%", opacity: 1 }
                        : shouldReduceMotion
                          ? { opacity: 0 }
                          : { y: "110%", opacity: 1 }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.4, ease: "easeOut" }
                        : {
                          duration: 0.7,
                          delay: 0.08 + wordIndex * 0.06,
                          ease: [0.16, 1, 0.3, 1],
                        }
                    }
                    className="hero-noscript-visible inline-block"
                  >
                    {word}
                  </motion.span>
                  {idx < endWords.length - 1 ? " " : ""}
                </span>
              );
            })}
          </h1>

          {/* 3. Subtext */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={
              heroReady
                ? shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0 }
                : shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 20 }
            }
            transition={{
              duration: 0.55,
              delay: shouldReduceMotion ? 0.1 : 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="hero-noscript-visible font-body-lg text-[16px] md:text-[18px] leading-[1.6] max-w-2xl mx-auto mb-10"
            style={{ color: "var(--text-muted)" }}
          >
            {heroContent.subtext}
          </motion.p>

          {/* 4. CTA Buttons with Magnetic Pull & Press Scale 0.97 */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={
              heroReady
                ? shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0 }
                : shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 20 }
            }
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0.15 : 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="hero-noscript-visible flex flex-wrap items-center justify-center gap-4 mb-10"
          >
            <MagneticButton
              href={heroContent.ctaPrimary.href}
              shouldReduceMotion={shouldReduceMotion}
              className="inline-flex items-center justify-center px-7 py-3 rounded-full font-body-md font-medium transition-shadow duration-300 min-h-[44px]"
              style={{
                backgroundColor: "var(--button)",
                color: "var(--button-text)",
                boxShadow: "0 16px 40px -8px rgba(0, 0, 0, 0.5)",
              }}
              hoverStyle={{
                backgroundColor: "var(--button-hover)",
                boxShadow:
                  "0 4px 24px -2px rgba(194, 58, 92, 0.5), 0 16px 40px -8px rgba(0, 0, 0, 0.5)",
              }}
              defaultStyle={{
                backgroundColor: "var(--button)",
                boxShadow: "0 16px 40px -8px rgba(0, 0, 0, 0.5)",
              }}
            >
              {heroContent.ctaPrimary.text}
            </MagneticButton>

            <MagneticButton
              href={heroContent.ctaSecondary.href}
              download={heroContent.ctaSecondary.downloadFilename}
              shouldReduceMotion={shouldReduceMotion}
              className="inline-flex items-center justify-center px-7 py-3 rounded-full font-body-md font-medium transition-shadow duration-300 min-h-[44px] glass"
              style={{
                color: "var(--accent)",
                borderColor: "var(--accent)",
              }}
              hoverStyle={{
                backgroundColor: "var(--glass-bg-strong)",
                boxShadow:
                  "0 4px 20px -2px rgba(240, 138, 163, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.25)",
              }}
              defaultStyle={{
                backgroundColor: "var(--glass-bg)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 16px 40px -8px rgba(0, 0, 0, 0.5)",
              }}
            >
              <span
                className="material-symbols-outlined text-[18px] mr-1.5"
                style={{ color: "var(--accent)" }}
              >
                download
              </span>
              {heroContent.ctaSecondary.text}
            </MagneticButton>
          </motion.div>
        </div>

        {/* 5. 3D Always-Fanned Glass Deck Showcase Canvas */}
        <div className="relative mt-4 lg:mt-8 w-full flex flex-col items-center overflow-visible">
          {/* Desktop Deck Wrapper: min(100vw - 48px, 1180px) */}
          <div
            className="hidden lg:flex relative h-[470px] py-6 mx-auto items-center justify-center overflow-visible"
            style={{
              width: "min(100vw - 48px, 1180px)",
              ["--card-w" as string]: "clamp(300px, 29vw, 365px)",
            }}
          >
            {/* Orbs Behind the Deck: Fade in with cards + Scroll Parallax (0.2x to 0.5x) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={heroReady ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, delay: shouldReduceMotion ? 0.15 : 0.8, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 z-0"
            >
              {/* Center Orb */}
              <motion.div style={{ y: orbCenterY }} className="absolute inset-0">
                <div
                  className="hero-orb-center pointer-events-none absolute w-[260px] h-[260px] rounded-full top-1/2 left-1/2"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(240, 138, 163, 0.55) 0%, rgba(240, 138, 163, 0.32) 45%, transparent 70%)",
                    filter: "blur(40px)",
                  }}
                />
              </motion.div>
              {/* Left Orb */}
              <motion.div style={{ y: orbLeftY }} className="absolute inset-0">
                <div
                  className="hero-orb-left pointer-events-none absolute w-[220px] h-[220px] rounded-full top-[52%]"
                  style={{
                    left: "calc(50% - var(--card-w) + 16px)",
                    background:
                      "radial-gradient(circle, rgba(194, 58, 122, 0.50) 0%, rgba(194, 58, 122, 0.28) 45%, transparent 70%)",
                    filter: "blur(40px)",
                  }}
                />
              </motion.div>
              {/* Right Orb */}
              <motion.div style={{ y: orbRightY }} className="absolute inset-0">
                <div
                  className="hero-orb-right pointer-events-none absolute w-[220px] h-[220px] rounded-full top-[52%]"
                  style={{
                    left: "calc(50% + var(--card-w) - 16px)",
                    background:
                      "radial-gradient(circle, rgba(224, 112, 138, 0.45) 0%, rgba(224, 112, 138, 0.25) 45%, transparent 70%)",
                    filter: "blur(40px)",
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Three Glass Cards */}
            {heroContent.cards.map((card: HeroCardData) => (
              <HeroDeckCard
                key={card.id}
                card={card}
                heroReady={heroReady}
                shouldReduceMotion={shouldReduceMotion}
                scrollDriftX={getDriftX(card.index)}
                cardsScrollOpacity={cardsScrollOpacity}
              />
            ))}
          </div>

          {/* Tablet & Mobile Swipeable Carousel (Below 1024px) */}
          <div className="lg:hidden w-full overflow-x-auto snap-x snap-mandatory flex gap-4 px-5 pt-4 pb-8 scrollbar-none">
            {mobileCards.map((card: HeroCardData, index: number) => {
              const isCenter = Boolean(card.isHighlight);

              return (
                <motion.div
                  key={card.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 40, scale: 0.9 }
                  }
                  animate={
                    heroReady
                      ? shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0, scale: 1 }
                      : shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 40, scale: 0.9 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.4, ease: "easeOut" }
                      : {
                        type: "spring",
                        stiffness: 190,
                        damping: 22,
                        delay: 0.8 + index * 0.14,
                      }
                  }
                  className={`hero-noscript-visible w-[85vw] max-w-[360px] h-[390px] shrink-0 snap-center rounded-3xl p-6 flex flex-col justify-between ${isCenter ? "hero-glass-card-center" : "hero-glass-card"
                    }`}
                  style={{
                    borderColor: isCenter ? "#F08AA3" : "var(--hero-glass-border)",
                    boxShadow: isCenter
                      ? "var(--hero-glass-shadow-center)"
                      : "var(--hero-glass-shadow)",
                  }}
                >
                  <div className="relative z-10 flex flex-col justify-between h-full w-full">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: isCenter
                              ? "var(--button)"
                              : "rgba(255, 235, 240, 0.12)",
                            color: isCenter ? "var(--button-text)" : "var(--accent)",
                            border: isCenter
                              ? "none"
                              : "1px solid var(--hero-glass-border)",
                          }}
                        >
                          <span className="material-symbols-outlined text-[24px]">
                            {card.icon}
                          </span>
                        </span>

                        <span
                          className="font-label-sm text-[12px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold"
                          style={{
                            backgroundColor: "rgba(255, 235, 240, 0.08)",
                            border: isCenter
                              ? "1px solid var(--accent)"
                              : "1px solid var(--hero-glass-border)",
                            color: "var(--chip-text)",
                          }}
                        >
                          {card.badge}
                        </span>
                      </div>

                      <h3
                        className="font-headline-sm text-[23px] font-semibold mb-2"
                        style={{ color: "#FFF4F6" }}
                      >
                        {card.title}
                      </h3>
                      <p
                        className="font-body-sm text-[14px] leading-relaxed mb-4 font-normal"
                        style={{ color: "#D1B8C0" }}
                      >
                        {card.description}
                      </p>
                    </div>

                    <div
                      className="pt-3 flex flex-wrap gap-2 items-center"
                      style={{ borderTop: "1px dashed var(--hero-glass-border)" }}
                    >
                      {card.chips.map((chip, chipIdx) => (
                        <span
                          key={chipIdx}
                          className="px-2 py-0.5 rounded-md font-label-sm text-[12px] font-medium"
                          style={{
                            backgroundColor: "rgba(255, 235, 240, 0.08)",
                            border: "1px solid var(--hero-glass-border)",
                            color: "var(--chip-text)",
                          }}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Under the Deck: "ALSO SKILLED IN" Row of 3 Secondary Skill Pills */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={
              heroReady
                ? shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0 }
                : shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16 }
            }
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0.2 : 1.15,
              ease: "easeOut",
            }}
            className="hero-noscript-visible mt-8 lg:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 z-20"
          >
            <span
              className="font-label-sm text-[13px] uppercase tracking-wider font-semibold"
              style={{ color: "var(--text-muted)" }}
            >
              {heroContent.secondarySkillsLabel}:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {heroContent.secondarySkills.map((skill) => (
                <motion.div
                  key={skill.id}
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full shadow-xs glass cursor-default"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {skill.icon}
                  </span>
                  <span
                    className="font-label-sm text-[13px] font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
