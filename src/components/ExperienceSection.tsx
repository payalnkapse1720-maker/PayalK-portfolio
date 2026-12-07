"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experienceContent, ExperienceItem } from "@/content/experience";
import { Reveal, Stagger } from "@/components/Reveal";

function ExperienceCard({
  item,
  shouldReduceMotion,
}: {
  item: ExperienceItem;
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="relative glass rounded-2xl p-7 md:p-8 transition-[border-color,box-shadow] duration-300"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2.5">
        <div className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="w-3.5 h-3.5 rounded-full shrink-0"
            style={{
              backgroundColor: "var(--accent)",
              boxShadow: "0 0 0 4px var(--card-surface)",
            }}
          />
          <h3
            className="font-headline-sm text-[20px] md:text-[22px] font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {item.title}
          </h3>
        </div>

        {item.chip && (
          <span
            className="font-label-sm text-[13px] uppercase tracking-wider px-3 py-1 rounded-full w-fit font-medium"
            style={{
              backgroundColor: "var(--tint)",
              color: "var(--chip-text)",
              border: "1px solid var(--border)",
            }}
          >
            {item.chip}
          </span>
        )}
      </div>

      <div className="pl-7">
        <p
          className={`font-label-sm text-[13px] ${item.description ? "mb-3" : ""}`}
          style={{ color: "var(--accent)" }}
        >
          {item.organization}
        </p>

        {item.description && (
          <p
            className="font-body-md text-[16px] leading-[1.65]"
            style={{ color: "var(--text-muted)" }}
          >
            {item.description}
          </p>
        )}
      </div>
    </motion.article>
  );
}

export function ExperienceSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id={experienceContent.sectionId}
      className="w-full py-24 relative scroll-mt-24"
    >
      <div className="max-w-[960px] mx-auto px-margin-mobile md:px-margin">
        {/* Section Header */}
        <Reveal>
          <div className="mb-14">
            <span
              className="font-label-sm text-[13px] uppercase tracking-wider block mb-2 font-semibold"
              style={{ color: "var(--accent)" }}
            >
              {experienceContent.badge}
            </span>
            <h2
              className="font-headline-lg text-[32px] md:text-[40px] leading-tight font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {experienceContent.heading}
            </h2>
          </div>
        </Reveal>

        {/* Timeline Rail + Stacked Glass Cards */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-8 md:left-10 top-6 bottom-6 w-[2px] pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, var(--accent), var(--tint))",
            }}
          />

          <Stagger className="relative space-y-6">
            {experienceContent.items.map((item) => (
              <ExperienceCard
                key={item.id}
                item={item}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
