"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ProjectItem } from "@/content/projects";

function ModalPreviewImage({ project }: { project: ProjectItem }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden"
      style={{
        backgroundColor: "var(--card-surface)",
      }}
    >
      {!imageFailed ? (
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 1024px) 90vw, 480px"
          className="object-cover object-top"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          style={{
            background:
              "linear-gradient(135deg, var(--tint) 0%, var(--card-surface) 100%)",
          }}
        >
          <span
            className="material-symbols-outlined text-[40px] mb-2"
            style={{ color: "var(--accent)" }}
          >
            web
          </span>
          <span
            className="font-headline-sm text-[20px] font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {project.title}
          </span>
          <span
            className="font-label-sm text-[13px] mt-1 uppercase tracking-wider"
            style={{ color: "var(--chip-text)" }}
          >
            {project.category}
          </span>
        </div>
      )}
    </div>
  );
}

interface ProjectModalProps {
  project: ProjectItem | null;
  projectIndex: number;
  totalProjects: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({
  project,
  projectIndex,
  totalProjects,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = project !== null;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !modalRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !modalRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const paddedIndex = String(projectIndex + 1).padStart(2, "0");
  const paddedTotal = String(totalProjects).padStart(2, "0");

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.15 : 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 modal-overlay"
        >
          <motion.div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 16 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 16 }
            }
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 md:p-10 modal-card glass"
          >
            {/* Top Navigation & Controls Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="font-label-sm text-[13px] uppercase tracking-wider font-semibold"
                  style={{ color: "var(--accent)" }}
                >
                  {paddedIndex} / {paddedTotal}
                </span>
                <span
                  className="font-label-sm text-[13px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-medium"
                  style={{
                    backgroundColor: "var(--tint)",
                    color: "var(--chip-text)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {project.type}
                </span>
                {project.status === "In progress" && (
                  <span
                    className="font-label-sm text-[13px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-medium"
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

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={onPrev}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                  style={{
                    backgroundColor: "var(--tint)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={onNext}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                  style={{
                    backgroundColor: "var(--tint)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_right
                  </span>
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close project modal"
                  onClick={onClose}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                  style={{
                    backgroundColor: "var(--tint)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    close
                  </span>
                </button>
              </div>
            </div>

            {/* Modal Content Body: Split Showcase Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Browser Frame Mockup */}
              <div className="lg:col-span-7">
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    border: "1px solid var(--border)",
                    boxShadow: "var(--shadow-dark)",
                  }}
                >
                  {/* Browser Chrome Header */}
                  <div
                    className="px-4 py-3 flex items-center gap-3"
                    style={{
                      backgroundColor: "var(--tint)",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <div className="flex gap-1.5 shrink-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: "var(--accent)", opacity: 0.7 }}
                      />
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: "var(--accent)", opacity: 0.35 }}
                      />
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: "var(--accent)", opacity: 0.25 }}
                      />
                    </div>
                    <div
                      className="mx-auto w-3/4 py-1 px-3 rounded-full text-center font-label-sm text-[13px] truncate"
                      style={{
                        backgroundColor: "var(--card-surface)",
                        color: "var(--chip-text)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {project.liveUrl}
                    </div>
                  </div>

                  {/* Browser Mockup Image */}
                  <ModalPreviewImage key={project.id} project={project} />
                </div>
              </div>

              {/* Right: Editorial Overview */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <span
                    className="font-label-sm text-[13px] uppercase tracking-wider block mb-2"
                    style={{ color: "var(--accent)" }}
                  >
                    {project.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="font-headline-md text-[28px] font-semibold mb-3 leading-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="font-body-md text-[15px] leading-relaxed mb-6"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {project.description}
                  </p>

                  {/* Tech / Scope Chips */}
                  <div className="mb-6">
                    <span
                      className="font-label-sm text-[13px] uppercase tracking-wider block mb-2.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Scope & Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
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

                  {/* Status Info */}
                  <div
                    className="p-4 rounded-xl mb-6 flex items-center justify-between"
                    style={{
                      backgroundColor: "var(--tint)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <div>
                      <span
                        className="font-label-sm text-[13px] uppercase tracking-wider block"
                        style={{ color: "var(--accent)" }}
                      >
                        Status
                      </span>
                      <span
                        className="font-body-sm text-[14px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {project.type}
                      </span>
                    </div>
                    <span
                      className="font-headline-sm text-[20px] font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Action Link (No GitHub buttons) */}
                <div
                  className="pt-4"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-6 rounded-full inline-flex items-center justify-center gap-2 font-body-sm text-[14px] font-medium transition-colors min-h-[44px] bg-button hover:bg-button-hover text-button-text"
                    style={{
                      boxShadow: "var(--shadow-button)",
                    }}
                  >
                    <span>
                      {project.status === "In progress"
                        ? "View Preview"
                        : "Live Demo"}
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_outward
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
