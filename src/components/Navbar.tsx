"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/criminal-liability", label: "Criminal Liability for AI Systems" },
  { href: "/line-drawing", label: "Line Drawing in AI Regulation" },
  { href: "/ai-liability-standards", label: "AI Liability Standards" },
  { href: "/machines-without-principles", label: "Machines Without Principles" },
  { href: "/regulating-ai-systems", label: "Regulating Artificial Intelligence Systems" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      className="sticky top-0 z-50 w-full"
      style={{ backgroundColor: "#6b8cba" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between flex-wrap gap-3">
        {/* Site title */}
        <Link
          href="/"
          className="text-white font-black text-xl tracking-tight hover:opacity-80 transition-opacity"
          style={{ fontFamily: "var(--font-nunito)" }}
        >
          AI Liability
        </Link>

        {/* Nav links */}
        <div className="flex flex-wrap gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-full text-sm font-700 transition-all"
                style={{
                  fontFamily: "var(--font-nunito)",
                  fontWeight: isActive ? 800 : 600,
                  backgroundColor: isActive
                    ? "rgba(255,255,255,0.25)"
                    : "transparent",
                  color: "white",
                  border: isActive
                    ? "2px solid rgba(255,255,255,0.6)"
                    : "2px solid transparent",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor =
                      "rgba(255,255,255,0.15)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
