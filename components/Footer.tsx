"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/navigation";

interface FooterLink {
  label: string;
  href: string;
}

const HELP_LINKS: FooterLink[] = [
  { label: "Shipping & Delivery", href: "#about" },
  { label: "Returns & Care", href: "#about" },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href: "#contact" },
  { label: "Terms & Conditions", href: "#contact" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div>
      <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-900">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-xs text-neutral-500 transition-colors hover:text-neutral-950"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CopyButton({
  value,
  label,
  copied,
  onCopy,
}: {
  value: string;
  label: string;
  copied: boolean;
  onCopy: (value: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onCopy(value)}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      title={copied ? "Copied" : `Copy ${label}`}
      className="inline-flex cursor-pointer items-center text-neutral-400 transition-colors hover:text-neutral-900"
    >
      {copied ? (
        <svg
          className="h-3.5 w-3.5 text-neutral-900"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
    </button>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState("");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}:${seconds}`);
    };

    const initialTimer = window.setTimeout(updateTime, 0);
    const interval = window.setInterval(updateTime, 1000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard?.writeText(value);
      setCopiedValue(value);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedValue(null);
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="contact" className="w-full border-t border-neutral-200/80 bg-white pt-16 pb-12 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Newsletter | Navigation + About | Help */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-900">
              Newsletter
            </h3>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-neutral-500">
              Sign up to receive 10% off your first order and stay updated on new
              linen and organic cotton releases.
            </p>

            {subscribed ? (
              <p className="mt-6 text-xs font-medium text-neutral-800">
                Thank you for subscribing to linen by mathew.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-6 flex max-w-sm items-end gap-4"
              >
                <div className="flex-1">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Email Address"
                    className="w-full border-b border-neutral-300 bg-transparent pb-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="cursor-pointer border-b border-neutral-900 pb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-900 transition-opacity hover:opacity-70"
                >
                  Sign Up
                </button>
              </form>
            )}
          </div>

          <div className="md:col-span-3">
            <FooterColumn title="About Us" links={NAV_ITEMS} />
          </div>

          <div className="md:col-span-2">
            <FooterColumn title="Help" links={HELP_LINKS} />
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-900">
              Social
            </h3>
            <div className="mt-4 flex items-center gap-4 text-neutral-700">
              <a
                href="#contact"
                aria-label="Instagram"
                className="transition-colors hover:text-neutral-950"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Facebook"
                className="transition-colors hover:text-neutral-950"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h-3a5 5 0 0 0-5 5v3H4v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3V3Z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Pinterest"
                className="transition-colors hover:text-neutral-950"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M10 17c1-4 1.5-6 2-8.5M9.5 13c-.8-1.8.4-4 2.5-4 2 0 3.2 1.3 3.2 3.1 0 1.9-1.1 3.4-2.6 3.4-.8 0-1.4-.5-1.3-1.2" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="transition-colors hover:text-neutral-950"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M8 11v5M8 8v.01M12 16v-5c0-1.5 1-2.5 2.5-2.5S17 9.5 17 11v5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row: Contact Us | Legal */}
        <div className="mt-14 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-900">
              Contact Us
            </h3>
            <div className="mt-4 space-y-2 text-xs text-neutral-500">
              <p className="flex items-center gap-2">
                <span>
                  Email:{" "}
                  <a
                    href="mailto:hello@linenbymathew.com"
                    className="underline underline-offset-4 transition-colors hover:text-neutral-950"
                  >
                    hello@linenbymathew.com
                  </a>
                </span>
                <CopyButton
                  value="hello@linenbymathew.com"
                  label="email address"
                  copied={copiedValue === "hello@linenbymathew.com"}
                  onCopy={handleCopy}
                />
              </p>
              <p className="flex items-center gap-2">
                <span>Phone: +91 98765 43210</span>
                <CopyButton
                  value="+91 98765 43210"
                  label="phone number"
                  copied={copiedValue === "+91 98765 43210"}
                  onCopy={handleCopy}
                />
              </p>
              <p>Hours: Monday – Saturday: 10 AM – 7 PM IST</p>
            </div>
          </div>

          <div className="md:col-span-3">
            <FooterColumn title="Legal" links={LEGAL_LINKS} />
          </div>
        </div>

        {/* Bottom bar: Live 24h railway clock (left) + Copyright (right) */}
        <div className="mt-14 flex flex-col gap-3 pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p
            aria-label="Current time"
            className="font-mono text-[11px] tabular-nums tracking-wider text-neutral-500"
          >
            {currentTime || "\u00a0"}
          </p>
          <p className="text-[11px] text-neutral-500 sm:text-right">
            &copy; 2026 linen by mathew
          </p>
        </div>
      </div>
    </footer>
  );
}
