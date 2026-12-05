"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export const INTRO_TIMING = {
  initialHold: 0.4,
  nameStart: 0.4,
  nameLetterStagger: 0.06,
  nameDuration: 0.9,
  lineStart: 1.1,
  lineDuration: 0.9,
  subtitleStart: 1.5,
  waitStart: 2.0,
  holdUntil: 2.5,
  curtainLift: 0.8,
  heroStart: 2.6,
  skipArm: 1.0,
} as const;

type IntroPhase = "hold" | "name" | "line" | "subtitle" | "wait" | "exit" | "done";

interface IntroContextValue {
  heroReady: boolean;
}

const IntroContext = createContext<IntroContextValue>({ heroReady: true });

export function useIntroReady() {
  return useContext(IntroContext).heroReady;
}

const INTRO_SESSION_KEY = "payal_intro_seen";
const CURTAIN_NAME = "Payal Kapse";
const CURTAIN_SUBTITLE = "FULL-STACK WEB DEVELOPER";

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

function CursorSpotlight() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );

  const mouseX = useMotionValue(-9999);
  const mouseY = useMotionValue(-9999);
  const spotlightOpacity = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 160, damping: 28, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 160, damping: 28, mass: 0.6 });

  const enabled = isFinePointer && !shouldReduceMotion;

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mouseX.set(e.clientX - 240);
      mouseY.set(e.clientY - 240);
      if (spotlightOpacity.get() === 0) {
        spotlightOpacity.set(1);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [enabled, mouseX, mouseY, spotlightOpacity]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 w-[480px] h-[480px] rounded-full pointer-events-none z-[1]"
      style={{
        x: springX,
        y: springY,
        opacity: spotlightOpacity,
        background:
          "radial-gradient(circle, rgba(240, 138, 163, 0.14) 0%, rgba(240, 138, 163, 0.05) 45%, transparent 70%)",
      }}
    />
  );
}

function IntroCurtain({ onHeroStart }: { onHeroStart: () => void }) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<IntroPhase>("hold");

  useEffect(() => {
    const startTime = performance.now();
    const logPhase = (name: string) => {
      const ms = Math.round(performance.now() - startTime);
      console.log(`[intro] phase ${name} at ${ms}ms`);
    };

    let forceIntro = false;
    try {
      forceIntro = new URLSearchParams(window.location.search).get("intro") === "1";
    } catch {
      forceIntro = false;
    }

    let alreadySeen = false;
    if (!forceIntro) {
      try {
        alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      } catch {
        alreadySeen = false;
      }
    } else {
      try {
        delete document.documentElement.dataset.introSeen;
      } catch {
        // Ignore DOM errors
      }
    }

    const timers: number[] = [];
    let listenersAttached = false;
    let hasExited = false;
    const previousOverflow = document.body.style.overflow;

    const restoreScroll = () => {
      document.body.style.overflow = previousOverflow;
    };

    const markSeen = () => {
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        document.documentElement.dataset.introSeen = "1";
      } catch {
        // Ignore storage failures
      }
    };

    if (shouldReduceMotion || alreadySeen) {
      const immediateTimer = window.setTimeout(() => {
        logPhase("done");
        onHeroStart();
        setPhase("done");
      }, 0);
      timers.push(immediateTimer);
      return () => {
        timers.forEach((id) => window.clearTimeout(id));
      };
    }

    // Lock page scroll during the intro
    document.body.style.overflow = "hidden";
    logPhase("hold");

    const handleSkip = (trigger: "pointerdown" | "keydown") => {
      if (hasExited) return;
      hasExited = true;

      const ms = Math.round(performance.now() - startTime);
      console.log(`[intro] skip (${trigger}) -> phase exit at ${ms}ms`);

      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;

      if (listenersAttached) {
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("keydown", onKeyDown);
        listenersAttached = false;
      }

      markSeen();
      setPhase("exit");
      onHeroStart();

      const doneAfterSkip = window.setTimeout(() => {
        restoreScroll();
        logPhase("done");
        setPhase("done");
      }, INTRO_TIMING.curtainLift * 1000);
      timers.push(doneAfterSkip);
    };

    const onPointerDown = () => handleSkip("pointerdown");
    const onKeyDown = () => handleSkip("keydown");

    timers.push(
      window.setTimeout(() => {
        logPhase("name");
        setPhase("name");
      }, INTRO_TIMING.nameStart * 1000),

      window.setTimeout(() => {
        listenersAttached = true;
        window.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("keydown", onKeyDown);
      }, INTRO_TIMING.skipArm * 1000),

      window.setTimeout(() => {
        logPhase("line");
        setPhase("line");
      }, INTRO_TIMING.lineStart * 1000),

      window.setTimeout(() => {
        logPhase("subtitle");
        setPhase("subtitle");
      }, INTRO_TIMING.subtitleStart * 1000),

      window.setTimeout(() => {
        logPhase("wait");
        setPhase("wait");
      }, INTRO_TIMING.waitStart * 1000),

      window.setTimeout(() => {
        if (hasExited) return;
        hasExited = true;
        if (listenersAttached) {
          window.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("keydown", onKeyDown);
          listenersAttached = false;
        }
        logPhase("exit");
        setPhase("exit");
      }, INTRO_TIMING.holdUntil * 1000),

      window.setTimeout(() => {
        onHeroStart();
      }, INTRO_TIMING.heroStart * 1000),

      window.setTimeout(() => {
        markSeen();
        restoreScroll();
        logPhase("done");
        setPhase("done");
      }, (INTRO_TIMING.holdUntil + INTRO_TIMING.curtainLift) * 1000)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      if (listenersAttached) {
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("keydown", onKeyDown);
      }
      restoreScroll();
    };
  }, [shouldReduceMotion, onHeroStart]);

  if (shouldReduceMotion || phase === "done") return null;

  const showName =
    phase === "name" ||
    phase === "line" ||
    phase === "subtitle" ||
    phase === "wait" ||
    phase === "exit";
  const showLine =
    phase === "line" ||
    phase === "subtitle" ||
    phase === "wait" ||
    phase === "exit";
  const showSubtitle =
    phase === "subtitle" || phase === "wait" || phase === "exit";
  const isExiting = phase === "exit";

  const letters = Array.from(CURTAIN_NAME);

  return (
    <motion.div
      id="intro-curtain"
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 cursor-pointer select-none"
      style={{
        backgroundColor: "#1A0D12",
      }}
      initial={{ y: "0%" }}
      animate={{ y: isExiting ? "-100%" : "0%" }}
      transition={
        isExiting
          ? { duration: INTRO_TIMING.curtainLift, ease: "easeInOut" }
          : { duration: 0 }
      }
    >
      {/* Centered Name, Line & Subtitle */}
      <motion.div
        className="flex flex-col items-center text-center"
        initial={{ opacity: 1, scale: 1 }}
        animate={
          isExiting ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }
        }
        transition={
          isExiting
            ? { duration: 0.5, ease: "easeInOut" }
            : { duration: 0 }
        }
      >
        {/* "Payal Kapse" letter-by-letter rise */}
        <div
          className="font-headline-lg text-[38px] md:text-[56px] leading-[1.15] tracking-tight font-semibold flex flex-wrap justify-center overflow-hidden pb-1"
          style={{ color: "#F7ECEE" }}
        >
          {letters.map((char, idx) => (
            <motion.span
              key={idx}
              initial={{ y: 40, opacity: 0 }}
              animate={showName ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
              transition={{
                duration: INTRO_TIMING.nameDuration,
                delay: showName ? idx * INTRO_TIMING.nameLetterStagger : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </div>

        {/* 1px #F08AA3 line, 220px wide, drawing from left */}
        <div className="w-[220px] h-[1px] mt-4 mb-4 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: showLine ? 1 : 0 }}
            transition={{
              duration: INTRO_TIMING.lineDuration,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-full h-full origin-left"
            style={{ backgroundColor: "#F08AA3" }}
          />
        </div>

        {/* Subtitle: "FULL-STACK WEB DEVELOPER" */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: showSubtitle ? 1 : 0 }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          className="font-label-sm uppercase"
          style={{
            fontSize: "13px",
            letterSpacing: "0.2em",
            color: "#F2A3B5",
          }}
        >
          {CURTAIN_SUBTITLE}
        </motion.span>
      </motion.div>

      {/* Bottom Center Skip Hint */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: isExiting ? 0 : showSubtitle ? 0.6 : 0 }}
        transition={{
          duration: isExiting ? 0.2 : 0.45,
          ease: "easeOut",
        }}
        className="font-label-sm fixed bottom-8 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          fontSize: "12px",
          color: "#C9AEB5",
        }}
      >
        Click to skip
      </motion.span>
    </motion.div>
  );
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [heroReady, setHeroReady] = useState(false);

  const handleHeroStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <IntroContext.Provider value={{ heroReady }}>
      <IntroCurtain onHeroStart={handleHeroStart} />
      <CursorSpotlight />
      {children}
    </IntroContext.Provider>
  );
}
