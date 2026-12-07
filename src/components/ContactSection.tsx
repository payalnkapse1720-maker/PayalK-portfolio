"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { contactContent } from "@/content/contact";
import { Reveal } from "@/components/Reveal";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          interests: selectedInterests,
          message,
          website: honeypot,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Something went wrong. Please check your details and try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Message received! I'll get back to you within 24 hours."
      );
      setName("");
      setEmail("");
      setSelectedInterests([]);
      setMessage("");
      setHoneypot("");
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to reach the server right now. Please try again or email directly."
      );
    }
  };

  return (
    <section
      id={contactContent.sectionId}
      className="w-full py-24 relative scroll-mt-24"
    >
      <div className="max-w-[1040px] mx-auto px-margin-mobile md:px-margin">
        {/* Section Title */}
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-14">
            <span
              className="font-label-sm text-[13px] uppercase tracking-wider block mb-2 font-semibold"
              style={{ color: "var(--accent)" }}
            >
              {contactContent.badge}
            </span>
            <h2
              className="font-headline-lg text-[32px] md:text-[40px] leading-tight font-semibold mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              {contactContent.heading}
            </h2>
            <p
              className="font-body-md text-[15px] leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {contactContent.description}
            </p>
          </div>
        </Reveal>

        {/* Glass Contact Card */}
        <Reveal delay={0.08}>
          <div className="glass rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Contact Form (7 cols) */}
              <div className="lg:col-span-7">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden Honeypot Field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-label-sm text-[13px] uppercase tracking-wider mb-2"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {contactContent.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={contactContent.form.namePlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl font-body-md text-[16px] md:text-[15px] transition-all"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-label-sm text-[13px] uppercase tracking-wider mb-2"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {contactContent.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={contactContent.form.emailPlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl font-body-md text-[16px] md:text-[15px] transition-all"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>

                  {/* Interest Chips */}
                  <div>
                    <span
                      className="block font-label-sm text-[13px] uppercase tracking-wider mb-2.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {contactContent.form.interestsLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {contactContent.form.interests.map((interest) => {
                        const isSelected = selectedInterests.includes(interest);
                        return (
                          <button
                            key={interest}
                            type="button"
                            onClick={() => toggleInterest(interest)}
                            aria-pressed={isSelected}
                            className="px-3.5 py-2 rounded-full font-label-sm text-[13px] font-medium transition-colors min-h-[44px] cursor-pointer"
                            style={{
                              backgroundColor: isSelected
                                ? "var(--button)"
                                : "var(--tint)",
                              color: isSelected
                                ? "var(--button-text)"
                                : "var(--chip-text)",
                              border: isSelected
                                ? "1px solid var(--accent)"
                                : "1px solid var(--border)",
                            }}
                          >
                            {interest}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-label-sm text-[13px] uppercase tracking-wider mb-2"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {contactContent.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={contactContent.form.messagePlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl font-body-md text-[16px] md:text-[15px] transition-all resize-none"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>

                  {/* Status Feedback Banner */}
                  {status === "success" && (
                    <div
                      role="status"
                      className="p-4 rounded-xl flex items-start gap-3 font-body-sm text-[14px]"
                      style={{
                        backgroundColor: "var(--tint)",
                        border: "1px solid var(--accent)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <span
                        className="material-symbols-outlined text-[20px] shrink-0"
                        style={{ color: "var(--accent)" }}
                      >
                        check_circle
                      </span>
                      <span>{feedback}</span>
                    </div>
                  )}

                  {status === "error" && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl flex items-start gap-3 font-body-sm text-[14px]"
                      style={{
                        backgroundColor: "var(--tint)",
                        border: "1px solid var(--accent)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <span
                        className="material-symbols-outlined text-[20px] shrink-0"
                        style={{ color: "var(--accent)" }}
                      >
                        error
                      </span>
                      <span>{feedback}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      disabled={status === "submitting"}
                      whileHover={
                        shouldReduceMotion || status === "submitting"
                          ? undefined
                          : { y: -2 }
                      }
                      whileTap={
                        shouldReduceMotion || status === "submitting"
                          ? undefined
                          : { scale: 0.97 }
                      }
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full font-body-md font-medium inline-flex items-center justify-center gap-2 min-h-[44px] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed bg-button hover:bg-button-hover text-button-text transition-colors"
                      style={{
                        boxShadow: "var(--shadow-button)",
                      }}
                    >
                      <span>
                        {status === "submitting"
                          ? contactContent.form.submittingLabel
                          : contactContent.form.submitLabel}
                      </span>
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          status === "submitting" ? "animate-spin" : ""
                        }`}
                      >
                        {status === "submitting" ? "refresh" : "send"}
                      </span>
                    </motion.button>
                  </div>
                </form>
              </div>

              {/* Direct Inbox & Resume (5 cols) */}
              <div
                className="lg:col-span-5 flex flex-col justify-between pt-8 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l"
                style={{ borderColor: "var(--border)" }}
              >
                <div>
                  <span
                    className="font-label-sm text-[13px] uppercase tracking-wider block mb-4"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Direct Channel
                  </span>

                  {/* Direct Inbox Card */}
                  <a
                    href={`mailto:${contactContent.email}`}
                    className="block p-4 rounded-2xl mb-6 transition-colors group"
                    style={{
                      backgroundColor: "var(--tint)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <span
                      className="font-label-sm text-[13px] uppercase block mb-1"
                      style={{ color: "var(--accent)" }}
                    >
                      {contactContent.inboxLabel}
                    </span>
                    <span
                      className="font-headline-sm text-[17px] sm:text-[18px] group-hover:text-accent transition-colors flex items-center justify-between gap-2 break-all"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <span>{contactContent.email}</span>
                      <span
                        className="material-symbols-outlined text-[18px] shrink-0"
                        style={{ color: "var(--accent)" }}
                      >
                        arrow_forward
                      </span>
                    </span>
                  </a>

                  <p
                    className="font-body-sm text-[14px] mb-8 leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {contactContent.availabilityNote}
                  </p>
                </div>

                {/* Download Resume CTA */}
                <div
                  className="pt-6"
                  style={{ borderTop: "1px dashed var(--glass-border)" }}
                >
                  <motion.a
                    href={contactContent.resumeUrl}
                    download
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-body-sm text-[14px] font-medium min-h-[44px] glass transition-colors"
                    style={{
                      color: "var(--accent)",
                      borderColor: "var(--accent)",
                    }}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      download
                    </span>
                    <span>{contactContent.resumeLabel}</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
