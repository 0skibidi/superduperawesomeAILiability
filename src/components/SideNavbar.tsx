"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/why-does-this-matter", label: "Why does this matter", color: "#7bc8a4" },
  { href: "/current-legal-landscape", label: "Current legal landscape", color: "#6b8cba" },
  { href: "/who-should-be-held-liable", label: "Who should be held liable", color: "#e8998d" },
  { href: "/proposed-solutions", label: "Proposed Solutions", color: "#b57bee" },
  { href: "/whats-missing-gaps", label: "What's missing / Gaps", color: "#f0c060" },
  { href: "/citations", label: "Citations", color: "#94a3b8" },
];

export default function SideNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <motion.nav
      className="fixed left-0 top-0 h-full z-50 flex flex-col overflow-hidden"
      style={{ backgroundColor: "#6b8cba" }}
      animate={{ width: isOpen ? 272 : 56 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      onHoverStart={() => setIsOpen(true)}
      onHoverEnd={() => setIsOpen(false)}
    >
      {/* Brand */}
      <Link
        href="/"
        className="flex items-center px-3 py-4 hover:opacity-80 transition-opacity flex-shrink-0"
        style={{ minHeight: 64 }}
      >
        {/* Logo dot */}
        <div
          className="flex-shrink-0 rounded-md flex items-center justify-center font-black text-white text-xs"
          style={{
            width: 32,
            height: 32,
            backgroundColor: "rgba(255,255,255,0.25)",
            fontFamily: "var(--font-nunito)",
          }}
        >
          AI
        </div>

        <motion.span
          className="ml-3 text-white font-black text-base whitespace-nowrap overflow-hidden"
          animate={{ opacity: isOpen ? 1 : 0, width: isOpen ? "auto" : 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          style={{ fontFamily: "var(--font-nunito)" }}
        >
          AI Liability
        </motion.span>
      </Link>

      {/* Divider */}
      <div className="mx-3 h-px bg-white/20 flex-shrink-0" />

      {/* Nav links */}
      <div className="flex-1 flex flex-col gap-1 py-4 px-2 overflow-y-auto">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-xl px-1 py-2 transition-colors hover:bg-white/10"
              style={{
                backgroundColor: isActive ? "rgba(255,255,255,0.2)" : undefined,
              }}
            >
              {/* Color indicator */}
              <div
                className="flex-shrink-0 rounded-md"
                style={{
                  width: 32,
                  height: 32,
                  backgroundColor: link.color,
                  boxShadow: isActive ? `0 0 0 2px white` : "none",
                }}
              />

              <motion.span
                className="text-white text-sm font-semibold whitespace-nowrap leading-tight overflow-hidden"
                animate={{ opacity: isOpen ? 1 : 0, width: isOpen ? "auto" : 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                style={{ fontFamily: "var(--font-nunito)", maxWidth: 192 }}
              >
                {link.label}
              </motion.span>
            </Link>
          );
        })}
      </div>

    </motion.nav>
  );
}
