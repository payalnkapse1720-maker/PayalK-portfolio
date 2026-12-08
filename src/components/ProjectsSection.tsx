"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { projectsContent, ProjectItem } from "@/content/projects";
import { Reveal } from "@/components/Reveal";
import { ProjectModal } from "@/components/ProjectModal";

function ProjectCard({
  project,
  onInspect,
  shouldReduceMotion,
}: {
  project: ProjectItem;
  onInspect: () => void;
  shouldReduceMotion: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const isInProgress = project.status === "In progress";

  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group glass rounded-2xl p-6 flex flex-col justify-between h-full transition-[border-color,box-shadow] duration-300"
    >
      <div>
        {/* 16:10 Project Screenshot with 1px Border & Wine Gradient Fallback */}
        <div
          className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-5"
          style={{
            border: "1px solid var(--border)",
            backgroundColor: "var(--card-surface)",
          }}
        >
          {!imageFailed ? (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 768px) 84vw, (max-width: 1024px) 45vw, 360px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div
              className="w-full h-full flex flex-col items-center justify-center p-4 text-center"
              style={{
                background:
                  "linear-gradient(135deg, var(--tint) 0%, var(--card-surface) 100%)",
              }}
            >
              <span
                className="material-symbols-outlined text-[32px] mb-1.5"
                style={{ color: "var(--accent)" }}
              >
                web
              </span>
              <span
                className="font-headline-sm text-[18px] font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Status / Type Mono Chips */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="px-2.5 py-0.5 rounded-full font-label-sm text-[13px] uppercase tracking-wider font-medium"
            style={{
              backgroundColor: "var(--tint)",
              color: "var(--chip-text)",
              border: "1px solid var(--border)",
            }}
          >
            {project.type}
          </span>
          {isInProgress && (
            <span
              className="px-2.5 py-0.5 rounded-full font-label-sm text-[13px] uppercase tracking-wider font-medium"
              style={{
                backgroundColor: "var(--tint)",
                color: "var(--accent)",
                border: "1px solid var(--accent)",
              }}
            >
              IN PROGRESS
            </span>
          )}
        </div>

        {/* Number, Title & Description */}
        <span
          className="font-label-sm text-[13px] uppercase tracking-wider block mb-1"
          style={{ color: "var(--accent)" }}
        >
          {project.number}
        </span>
        <h3
          className="font-headline-sm text-[22px] font-semibold mb-2 leading-snug"
          style={{ color: "var(--text-primary)" }}
        >
          {project.title}
        </h3>
        <p
          className="font-body-sm text-[14px] leading-relaxed mb-5"
          style={{ color: "var(--text-muted)" }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md font-label-sm text-[13px] font-medium"
              style={{
                backgroundColor: "var(--tint)",
                border: "1px solid var(--border)",
                color: "var(--chip-text)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Link + Inspect Details Button (No GitHub buttons) */}
      <div>
        <div
          className="flex items-center justify-between gap-3 pt-4 mb-4"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label-sm text-[13px] font-medium inline-flex items-center gap-1.5 min-h-[44px] shrink-0 hover:underline"
            style={{ color: "var(--accent)" }}
          >
            <span>{isInProgress ? "View Preview" : "Live Demo"}</span>
            <span className="material-symbols-outlined text-[16px]">
              arrow_outward
            </span>
          </a>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={project.liveUrl}
            className="font-label-sm text-[13px] truncate min-h-[44px] inline-flex items-center hover:underline"
            style={{ color: "var(--text-muted)" }}
          >
            {project.liveUrl.replace(/^https?:\/\/(www\.)?/, "")}
          </a>
        </div>

        <button
          type="button"
          onClick={onInspect}
          className="w-full py-2.5 px-4 rounded-full font-label-sm text-[13px] font-medium transition-colors min-h-[44px] cursor-pointer bg-button hover:bg-button-hover text-button-text"
          style={{
            boxShadow: "var(--shadow-button)",
          }}
        >
          Inspect Details
        </button>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const projects = projectsContent.projects;
  const liveCount = projects.filter((p) => p.status === "Live").length;
  const inProgressCount = projects.filter((p) => p.status === "In progress").length;
  const statusSummary = [
    liveCount > 0 ? `${liveCount} live` : null,
    inProgressCount > 0 ? `${inProgressCount} in progress` : null,
  ]
    .filter(Boolean)
    .join(", ");
  const activeProject = activeIndex !== null ? projects[activeIndex] : null;

  const handleClose = () => setActiveIndex(null);
  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + projects.length) % projects.length
    );
  };
  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % projects.length
    );
  };

  return (
    <section
      id={projectsContent.sectionId}
      className="w-full py-24 relative scroll-mt-24"
    >
      <div className="max-w-[1240px] mx-auto px-margin-mobile md:px-margin">
        {/* Section Title */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <span
                className="font-label-sm text-[13px] uppercase tracking-wider block mb-2 font-semibold"
                style={{ color: "var(--accent)" }}
              >
                {projectsContent.badge}
              </span>
              <h2
                className="font-headline-lg text-[32px] md:text-[40px] leading-tight font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {projectsContent.heading}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span
                className="font-label-sm text-[13px]"
                style={{ color: "var(--text-muted)" }}
              >
                {statusSummary}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Snap-Scroll Row on Mobile; 2/3-Column Grid on Tablet & Desktop */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none pb-4 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 scrollbar-none">
          {projects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.08}
              className="w-[84vw] max-w-[360px] md:w-auto md:max-w-none shrink-0 snap-center h-full"
            >
              <ProjectCard
                project={project}
                onInspect={() => setActiveIndex(idx)}
                shouldReduceMotion={shouldReduceMotion}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        projectIndex={activeIndex ?? 0}
        totalProjects={projects.length}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
