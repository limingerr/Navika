"use client";
import { useEffect, useRef, useState } from "react";

export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

export function ScrollProgressBar({ label = "Progres baca halaman" }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setProgress(ratio);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true" title={label}>
      <span
        className="scroll-progress-fill"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
  style,
  ...props
}) {
  const ref = useRef(null);
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined";

    if (prefersReduced) {
      setPhase("visible");
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setPhase("visible");
      return;
    }

    setPhase("pending");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase("visible");
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const revealClass =
    phase === "pending"
      ? "motion-reveal"
      : phase === "visible"
      ? "motion-reveal is-visible"
      : "";

  const mergedStyle =
    delay > 0 ? { "--reveal-delay": `${Math.min(delay, 280)}ms`, ...style } : style;

  return (
    <Tag
      ref={ref}
      className={`${revealClass} ${className}`.trim()}
      style={mergedStyle}
      {...props}
    >
      {children}
    </Tag>
  );
}
