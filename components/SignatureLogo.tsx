"use client";

import { useEffect, useRef } from "react";
import { La_Belle_Aurore } from "next/font/google";

const signatureFont = La_Belle_Aurore({
  weight: "400",
  subsets: ["latin"],
});

export default function SignatureLogo({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const fillTextRef = useRef<SVGTextElement | null>(null);

  useEffect(() => {
    const fillEl = fillTextRef.current;
    if (!fillEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fillEl.style.clipPath = "inset(0 0% 0 0)";
      return;
    }

    let current = 0;
    let target = 0;
    let rafId = 0;
    let last = performance.now();

    const readTarget = () => {
      const el = svgRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.86;
      const end = window.innerHeight * 0.34;
      const raw = (start - rect.top) / (start - end);
      return Math.min(1, Math.max(0, raw));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      target = readTarget();
      const factor = 1 - Math.exp(-dt / 0.14);
      current += (target - current) * factor;

      if (Math.abs(target - current) < 0.001) {
        current = target;
      }

      const rightInset = ((1 - current) * 100).toFixed(2);
      fillEl.style.clipPath = `inset(0 ${rightInset}% 0 0)`;

      if (Math.abs(target - current) >= 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      target = readTarget();
      if (!rafId) {
        last = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    target = readTarget();
    current = target;
    fillEl.style.clipPath = `inset(0 ${((1 - current) * 100).toFixed(2)}% 0 0)`;

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 580 220"
      role="img"
      aria-label="linen by mathew"
      className={className}
      fill="none"
    >
      <g transform="rotate(-12 250 60)">
        <text
          ref={fillTextRef}
          x="290"
          y="128"
          textAnchor="middle"
          fill="#0a0a0a"
          fontSize="96"
          letterSpacing="0"
          wordSpacing="-18"
          style={{ clipPath: "inset(0 100% 0 0)" }}
          className={`${signatureFont.className} will-change-[clip-path]`}
        >
          linen by mathew
        </text>
      </g>
    </svg>
  );
}
