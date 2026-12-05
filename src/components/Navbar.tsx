"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { siteConfig } from "@/content/siteConfig";

export function Navbar() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Track 40px scroll to shrink header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver to highlight active nav link by scroll position
  useEffect(() => {
    const sectionIds = siteConfig.navLinks
      .map((item) => item.href.replace(/^#/, ""))
      .filter(Boolean);

    const observerCallback: IntersectionObserverCallback = (entries) => {
      // Find the entry that has the highest intersection ratio or is currently intersecting
      const visibleEntries = entries.filter((e) => e.isIntersecting);
      if (visibleEntries.length > 0) {
        // Pick the one closest to the top
        const sorted = visibleEntries.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        );
        setActiveSection(sorted[0].target.id);
      }
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "-96px 0px -40% 0px",
      threshold: [0.1, 0.3, 0.6],
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "h-16" : "h-20"
      }`}
      style={{
        backgroundColor: isScrolled
          ? "rgba(22, 10, 15, 0.82)"
          : "rgba(26, 13, 18, 0.55)",
        backdropFilter: isScrolled ? "blur(20px)" : "blur(14px)",
        WebkitBackdropFilter: isScrolled ? "blur(20px)" : "blur(14px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* 2px scroll-progress bar in #F08AA3 */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left"
        style={{
          scaleX,
          backgroundColor: "#F08AA3",
        }}
      />

      <div
        className={`max-w-[1240px] mx-auto px-margin-mobile md:px-margin flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "h-16" : "h-20"
        }`}
      >
        {/* Brand & Discipline Badge */}
        <div className="flex items-center gap-space-sm">
          <a
            className="flex items-center gap-2 group min-h-[44px]"
            data-path="about"
            href="#"
            onClick={closeMobileMenu}
          >
            <span
              className="font-headline-sm text-headline-sm tracking-tight transition-colors group-hover:text-accent"
              style={{ color: "var(--text-primary)" }}
            >
              {siteConfig.name}
            </span>
          </a>
          <span
            className="hidden sm:inline-flex items-center font-label-sm text-label-sm uppercase px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: "var(--tint)",
              color: "var(--chip-text)",
              border: "1px solid var(--border)",
            }}
          >
            {siteConfig.role}
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {siteConfig.navLinks.map((item) => {
            const sectionId = item.href.replace(/^#/, "");
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.label}
                className="relative font-body-md text-body-md transition-colors py-2 hover:text-accent"
                style={{
                  color: isActive ? "var(--accent)" : "var(--text-muted)",
                }}
                data-path={item.label.toLowerCase()}
                href={item.href}
              >
                {item.label}
                {/* Animated #F08AA3 underline */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                    style={{ backgroundColor: "#F08AA3" }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }
                    }
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          {/* Download Resume Button with Motion */}
          <motion.a
            download
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="hidden sm:inline-flex items-center justify-center font-body-sm text-body-sm px-5 py-2.5 rounded-full min-h-[44px] transition-shadow duration-300"
            href={siteConfig.resumeUrl}
            style={{
              backgroundColor: "var(--button)",
              color: "var(--button-text)",
              boxShadow: "var(--shadow-button)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--button-hover)";
              e.currentTarget.style.boxShadow =
                "0 4px 20px -2px rgba(194, 58, 92, 0.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--button)";
              e.currentTarget.style.boxShadow = "var(--shadow-button)";
            }}
          >
            <span>Download Resume</span>
          </motion.a>

          {/* Profile Avatar Link */}
          <motion.a
            href="#contact"
            aria-label="Contact"
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-shadow duration-300"
            style={{ backgroundColor: "var(--button)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--button-hover)";
              e.currentTarget.style.boxShadow =
                "0 4px 16px -1px rgba(194, 58, 92, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--button)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ color: "var(--button-text)" }}
            >
              person
            </span>
          </motion.a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
            style={{
              color: "var(--text-primary)",
            }}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={toggleMobileMenu}
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden w-full px-6 py-6 flex flex-col gap-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200"
          style={{
            backgroundColor: "rgba(26, 13, 18, 0.85)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <nav className="flex flex-col gap-1">
            {siteConfig.navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMobileMenu}
                className="min-h-[44px] flex items-center font-body-md text-[16px] px-4 py-2.5 rounded-xl transition-all hover:text-accent"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div
            className="pt-3 sm:hidden"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <motion.a
              href={siteConfig.resumeUrl}
              download
              whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
              onClick={closeMobileMenu}
              className="w-full inline-flex items-center justify-center font-body-sm text-body-sm px-5 py-3 rounded-full transition-shadow duration-300 min-h-[44px]"
              style={{
                backgroundColor: "var(--button)",
                color: "var(--button-text)",
                boxShadow: "var(--shadow-button)",
              }}
            >
              <span>Download Resume</span>
            </motion.a>
          </div>
        </div>
      )}
    </header>
  );
}
