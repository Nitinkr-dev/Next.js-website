"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Reveal from "@/components/Reveal";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
  { href: "#products", label: "Projects" },
    { href: "#testimonials", label: "Clients" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo (brand text only - image removed) */}
        <Reveal distance={24} duration={0.55} delay={0.08}>
          <Link href="/" className="flex items-center gap-3">
            <div className="leading-none">
              <span className="font-display font-bold text-primary text-xl">BHARAT</span>
              <span className="font-display font-semibold text-gray-500 text-sm block">ENTERPRISES</span>
            </div>
          </Link>
        </Reveal>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="cta-btn px-5 py-2 text-sm hidden sm:inline-flex items-center gap-1.5"
        >
          Get a Quote
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M2 7h10M7 2l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {menuOpen ? (
              <path
                d="M5 5l12 12M17 5L5 17"
                stroke="#0D2B5E"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <>
                <path d="M3 6h16M3 11h16M3 16h16" stroke="#0D2B5E" strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 py-3 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link text-sm py-1"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="cta-btn px-4 py-2.5 text-sm text-center mt-1"
            onClick={() => setMenuOpen(false)}
          >
            Get a Quote
          </a>
        </div>
      )}
    </nav>
  );
}
