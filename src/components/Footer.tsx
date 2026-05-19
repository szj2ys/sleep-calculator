"use client";

import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/tips", label: "Sleep Tips" },
  { href: "/faq", label: "FAQ" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/[0.06] bg-[#0a0a0f] mt-auto safe-area-bottom">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-sm text-[#94a3b8] text-center sm:text-left">
            &copy; {currentYear} Sleep Calculator. All rights reserved.
          </p>

          {/* Footer Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#94a3b8] hover:text-foreground transition-colors duration-300 touch-target flex items-center"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Disclaimer */}
        <p className="mt-6 text-xs text-center text-[#94a3b8]/60 max-w-2xl mx-auto leading-relaxed">
          This tool provides general sleep timing suggestions based on average
          sleep cycle duration. Individual sleep needs vary. Consult a
          healthcare professional for persistent sleep issues.
        </p>
      </div>
    </footer>
  );
}
