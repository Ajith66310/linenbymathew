"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "#collections" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!enquiryOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEnquiryOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enquiryOpen]);

  const openEnquiry = () => {
    setSubmitted(false);
    setMobileMenuOpen(false);
    setEnquiryOpen(true);
  };

  const solidNav = scrolled || mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-colors duration-300 ${
          solidNav
            ? "border-b border-neutral-200/80 bg-white/95 backdrop-blur"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left side: Brand logo */}
          <Link
            href="/"
            className={`font-serif text-xl font-medium tracking-[0.14em] lowercase transition-colors duration-300 hover:opacity-80 sm:text-2xl ${
              solidNav ? "text-neutral-950" : "text-white"
            }`}
          >
            linen by mathew
          </Link>

          {/* Right side: Nav items + Enquiry button */}
          <div className="flex items-center gap-6">
            <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-300 ${
                    solidNav
                      ? "text-neutral-600 hover:text-neutral-950"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={openEnquiry}
              className={`hidden cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 md:ml-4 md:inline-flex lg:ml-6 ${
                solidNav
                  ? "bg-neutral-900 text-white hover:bg-neutral-700"
                  : "bg-white text-neutral-950 hover:bg-neutral-200"
              }`}
            >
              Enquiry
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className={`inline-flex items-center justify-center rounded-md p-2 transition-colors md:hidden ${
                solidNav
                  ? "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                  : "text-white hover:bg-white/10"
              }`}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileMenuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-2 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={openEnquiry}
                className="mt-1 w-fit cursor-pointer rounded-full bg-neutral-900 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
              >
                Enquiry
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Enquiry Modal */}
      {enquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setEnquiryOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 id="enquiry-title" className="text-lg font-semibold text-neutral-950">
                Make an Enquiry
              </h2>
              <button
                type="button"
                onClick={() => setEnquiryOpen(false)}
                aria-label="Close enquiry dialog"
                className="cursor-pointer rounded-md p-1 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {submitted ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm text-neutral-600">
                  Thank you for reaching out to linen by mathew. We will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(false)}
                  className="cursor-pointer rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                className="mt-4 space-y-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div>
                  <label htmlFor="enquiry-name" className="block text-sm font-medium text-neutral-700">
                    Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-email" className="block text-sm font-medium text-neutral-700">
                    Email
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-message" className="block text-sm font-medium text-neutral-700">
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    required
                    placeholder="Tell us what you are looking for..."
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-900"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEnquiryOpen(false)}
                    className="cursor-pointer rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
                  >
                    Send Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

