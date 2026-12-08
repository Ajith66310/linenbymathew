"use client";

import { useEffect, useId, useRef } from "react";
import { La_Belle_Aurore } from "next/font/google";

const signatureFont = La_Belle_Aurore({
  weight: "400",
  subsets: ["latin"],
});

export default function SignatureLogo({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const stop1Ref = useRef<SVGStopElement | null>(null);
  const stop2Ref = useRef<SVGStopElement | null>(null);
  const gradId = useId();

  useEffect(() => {
    const applyProgress = (clamped: number) => {
      const stop1 = stop1Ref.current;
      const stop2 = stop2Ref.current;
      if (!stop1 || !stop2) return;

      const feather = 10;
      const p = clamped * (100 + feather);
      const s1 = Math.max(0, Math.min(100, p - feather));
      const s2 = Math.max(0, Math.min(100, p));
      const s2Opacity = p > 100 ? Math.min(1, (p - 100) / feather) : 0;

      stop1.setAttribute("offset", `${s1}%`);
      stop2.setAttribute("offset", `${s2}%`);
      stop2.setAttribute("stop-opacity", String(s2Opacity));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = svgRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.88;
      const end = window.innerHeight * 0.36;
      const raw = (start - rect.top) / (start - end);
      applyProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    rafId = window.requestAnimationFrame(updateProgress);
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
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop ref={stop1Ref} offset="0%" stopColor="#0a0a0a" stopOpacity="1" />
          <stop ref={stop2Ref} offset="0%" stopColor="#0a0a0a" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g transform="rotate(-18 250 380)">
        <text
          x="16"
          y="138"
          textAnchor="start"
          fill={`url(#${gradId})`}
          fontSize="96"
          letterSpacing="0"
          wordSpacing="-18"
          className={signatureFont.className}
        >
          linen by mathew
        </text>
      </g>
    </svg>
  );
}
