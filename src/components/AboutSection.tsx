"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { aboutContent } from "@/content/about";
import { Reveal } from "@/components/Reveal";

function AnimatedStatChip({
  label,
  shouldReduceMotion,
}: {
  label: string;
  shouldReduceMotion: boolean;
}) {
  const chipRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(chipRef, { once: true, amount: 0.2 });
  const hasAnimatedRef = useRef(false);

  const match = /^(\d+)(.*)$/.exec(label);
  const targetNumber = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";

  const [displayCount, setDisplayCount] = useState<number>(
    targetNumber !== null && !shouldReduceMotion ? 0 : targetNumber ?? 0
  );

  useEffect(() => {
    if (targetNumber === null || shouldReduceMotion || !isInView || hasAnimatedRef.current) {
      return;
    }
    hasAnimatedRef.current = true;
    const controls = animate(0, targetNumber, {
      duration: 0.85,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, shouldReduceMotion, targetNumber]);

  const renderedText =
    targetNumber !== null
      ? `${shouldReduceMotion ? targetNumber : displayCount}${suffix}`
      : label;

  return (
    <motion.span
      ref={chipRef}
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="inline-flex items-center px-3.5 py-1.5 rounded-full font-label-sm text-[13px] font-medium transition-colors glass cursor-default"
      style={{
        color: "var(--chip-text)",
      }}
    >
      {renderedText}
    </motion.span>
  );
}

export function AboutSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id={aboutContent.sectionId}
      className="w-full py-20 lg:py-28 relative scroll-mt-24"
    >
      <div className="max-w-[1140px] mx-auto px-margin-mobile md:px-margin">
        <Reveal>
          {/* Glass Card Container */}
          <div className="rounded-3xl p-8 md:p-12 lg:p-16 relative overflow-hidden glass">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
              {/* Left Column: Circular Photo with 3px Accent Ring */}
              <div className="md:col-span-5 flex justify-center">
                <div
                  className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden shrink-0"
                  style={{
                    backgroundColor: "var(--tint)",
                    border: "3px solid var(--accent)",
                    boxShadow: "var(--shadow-dark)",
                  }}
                >
                  {!imageFailed ? (
                    <Image
                      src={aboutContent.image.src}
                      alt={aboutContent.image.alt}
                      width={aboutContent.image.width}
                      height={aboutContent.image.height}
                      priority
                      className="w-full h-full object-cover rounded-full"
                      onError={() => setImageFailed(true)}
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center p-4 text-center rounded-full"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--tint) 0%, var(--card-surface) 100%)",
                      }}
                    >
                      <span
                        className="material-symbols-outlined text-[48px] mb-1"
                        style={{ color: "var(--accent)" }}
                      >
                        account_circle
                      </span>
                      <span
                        className="font-headline-sm text-[18px] font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {aboutContent.image.alt}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Narrative & Stats */}
              <div className="md:col-span-7 flex flex-col justify-center text-left">
                <Reveal delay={0.05}>
                  {/* Mono Label */}
                  <span
                    className="font-label-sm text-[13px] uppercase tracking-wider font-semibold block mb-3"
                    style={{ color: "var(--accent)" }}
                  >
                    {aboutContent.badge}
                  </span>

                  {/* Newsreader Heading with Italic Accent Word */}
                  <h2
                    className="font-headline-lg text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.18] font-semibold mb-6"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {aboutContent.heading.start}
                    <span
                      className="italic font-normal"
                      style={{ color: "var(--accent)" }}
                    >
                      {aboutContent.heading.accent}
                    </span>
                    {aboutContent.heading.end}
                  </h2>
                </Reveal>

                {/* Paragraphs */}
                <div
                  className="space-y-4 mb-8 font-body-md text-[15px] sm:text-[16px] leading-[1.65]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {aboutContent.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Stat Chips (stacked on mobile, row on sm+) */}
                <div
                  className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2.5 pt-4"
                  style={{ borderTop: "1px dashed var(--glass-border)" }}
                >
                  {aboutContent.statChips.map((chip, idx) => (
                    <AnimatedStatChip
                      key={idx}
                      label={chip}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
