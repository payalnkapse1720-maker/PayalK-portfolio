"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillsContent, SkillCategory } from "@/content/skills";
import { Reveal } from "@/components/Reveal";

function SkillCard({
  category,
  shouldReduceMotion,
}: {
  category: SkillCategory;
  shouldReduceMotion: boolean;
}) {
  const isComingSoon = category.status === "coming-soon";
  const isCore = Boolean(category.isCore) && !isComingSoon;

  if (isComingSoon) {
    return (
      <div
        aria-disabled="true"
        className="glass rounded-2xl p-7 h-full flex flex-col justify-between"
        style={{
          border: "1px dashed var(--glass-border)",
        }}
      >
        <div className="opacity-70 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: "var(--tint)",
                  color: "var(--chip-text)",
                  border: "1px solid var(--border)",
                }}
              >
                <span className="material-symbols-outlined text-[24px]">
                  {category.icon}
                </span>
              </div>
              <span
                className="font-label-sm text-[13px] uppercase tracking-wider px-3 py-1 rounded-full font-medium"
                style={{
                  backgroundColor: "var(--tint)",
                  color: "var(--chip-text)",
                  border: "1px solid var(--border)",
                }}
              >
                COMING SOON
              </span>
            </div>

            <span
              className="font-label-sm text-[13px] uppercase tracking-wider block mb-1.5"
              style={{ color: "var(--text-muted)" }}
            >
              {category.category}
            </span>
            <h3
              className="font-headline-sm text-[22px] font-semibold mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              {category.title}
            </h3>
            <p
              className="font-body-sm text-[14px] leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {category.description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="glass rounded-2xl p-7 h-full flex flex-col justify-between transition-[border-color,box-shadow] duration-300"
      style={
        isCore
          ? {
              borderColor: "var(--accent)",
              boxShadow: "var(--shadow-center-card)",
            }
          : undefined
      }
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-6">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: isCore ? "var(--button)" : "var(--tint)",
              color: isCore ? "var(--button-text)" : "var(--accent)",
              border: isCore ? "none" : "1px solid var(--border)",
            }}
          >
            <span className="material-symbols-outlined text-[24px]">
              {category.icon}
            </span>
          </div>

          {isCore && (
            <span
              className="font-label-sm text-[13px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold"
              style={{
                backgroundColor: "var(--tint)",
                color: "var(--chip-text)",
                border: "1px solid var(--accent)",
              }}
            >
              CORE
            </span>
          )}
        </div>

        <span
          className="font-label-sm text-[13px] uppercase tracking-wider block mb-1.5"
          style={{ color: "var(--accent)" }}
        >
          {category.category}
        </span>
        <h3
          className="font-headline-sm text-[22px] font-semibold mb-3"
          style={{ color: "var(--text-primary)" }}
        >
          {category.title}
        </h3>
        <p
          className="font-body-sm text-[14px] leading-relaxed mb-6"
          style={{ color: "var(--text-muted)" }}
        >
          {category.description}
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2 pt-4"
        style={{ borderTop: "1px dashed var(--glass-border)" }}
      >
        {category.chips.slice(0, 4).map((chip) => (
          <span
            key={chip}
            className="px-2.5 py-1 rounded-md font-label-sm text-[13px] font-medium"
            style={{
              backgroundColor: "var(--tint)",
              border: "1px solid var(--border)",
              color: "var(--chip-text)",
            }}
          >
            {chip}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function SkillsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id={skillsContent.sectionId}
      className="w-full py-24 relative scroll-mt-24"
    >
      <div className="max-w-[1140px] mx-auto px-margin-mobile md:px-margin">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <span
                className="font-label-sm text-[13px] uppercase tracking-wider block mb-2 font-semibold"
                style={{ color: "var(--accent)" }}
              >
                {skillsContent.badge}
              </span>
              <h2
                className="font-headline-lg text-[32px] md:text-[40px] leading-tight font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {skillsContent.heading}
              </h2>
            </div>
            <p
              className="font-body-md text-[15px] max-w-md leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {skillsContent.description}
            </p>
          </div>
        </Reveal>

        {/* 3-Column Desktop Grid / 2-Column Tablet / 1-Column Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsContent.categories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 0.08}
              className={
                category.isCore ? "md:col-span-2 lg:col-span-2 h-full" : "h-full"
              }
            >
              <SkillCard
                category={category}
                shouldReduceMotion={shouldReduceMotion}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
