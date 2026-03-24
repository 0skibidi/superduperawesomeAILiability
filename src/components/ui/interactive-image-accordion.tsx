"use client";

import React, { useState } from "react";
import Link from "next/link";

const accordionItems = [
  {
    id: 1,
    title: "Why does this matter",
    href: "/why-does-this-matter",
    color: "#7bc8a4",
    colorDark: "#4fa880",
    imageUrl: "/why-does-this-matter-main.jpeg",
    imageCredit: "iStock",
  },
  {
    id: 2,
    title: "Current legal landscape",
    href: "/current-legal-landscape",
    color: "#6b8cba",
    colorDark: "#4a6a96",
    imageUrl: "/current-legal-landscape-main.png",
    imageCredit: "LinkedIn",
  },
  {
    id: 3,
    title: "Who should be held liable",
    href: "/who-should-be-held-liable",
    color: "#e8998d",
    colorDark: "#c9675a",
    imageUrl: "/why-does-this-matter-robot.jpg",
    imageCredit: "iStock",
  },
  {
    id: 4,
    title: "Proposed Solutions",
    href: "/proposed-solutions",
    color: "#b57bee",
    colorDark: "#8a4fcc",
    imageUrl: "/proposed-solutions-main.png",
    imageCredit: "Tech Policy Press",
  },
  {
    id: 5,
    title: "What's missing / Gaps",
    href: "/whats-missing-gaps",
    color: "#f0c060",
    colorDark: "#c99020",
    imageUrl: "/whats-missing-gaps-main.jpeg",
    imageCredit: "The Stringing Fly",
  },
];

function AccordionItem({
  item,
  isActive,
  onMouseEnter,
}: {
  item: (typeof accordionItems)[0];
  isActive: boolean;
  onMouseEnter: () => void;
}) {
  return (
    <Link
      href={item.href}
      className={`
        relative h-[460px] rounded-2xl overflow-hidden cursor-pointer flex-shrink-0
        transition-all duration-700 ease-in-out
        ${isActive ? "w-[340px]" : "w-[58px]"}
      `}
      onMouseEnter={onMouseEnter}
    >
      {/* Background — real image or gradient placeholder */}
      {item.imageUrl ? (
        <img
          src={item.imageUrl}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <>
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              background: `linear-gradient(155deg, ${item.color} 0%, ${item.colorDark} 100%)`,
            }}
          />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </>
      )}

      {/* Dark overlay at bottom for text */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)",
        }}
      />

      {/* Caption — active: horizontal at bottom; inactive: vertical from top */}
      {isActive ? (
        <span
          className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white text-sm font-bold whitespace-nowrap opacity-100 transition-opacity duration-500"
          style={{ fontFamily: "var(--font-nunito)", letterSpacing: "0.02em" }}
        >
          {item.title}
        </span>
      ) : (
        <span
          className="absolute top-5 left-1/2 -translate-x-1/2 text-white text-sm font-bold opacity-80"
          style={{
            fontFamily: "var(--font-nunito)",
            letterSpacing: "0.05em",
            writingMode: "vertical-lr",
          }}
        >
          {item.title}
        </span>
      )}

      {/* "Read more" on active */}
      <span
        className={`absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-white/70 font-semibold tracking-widest transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0"}`}
        style={{ fontFamily: "var(--font-nunito)" }}
      >
        READ MORE →
      </span>

      {/* Image credit — always visible */}
      {item.imageCredit && (
        <span
          className="absolute bottom-10 right-2 text-[9px] text-white/80 px-1.5 py-0.5 rounded"
          style={{
            fontFamily: "var(--font-nunito)",
            backgroundColor: "rgba(0,0,0,0.45)",
          }}
        >
          Sourced from {item.imageCredit}
        </span>
      )}
    </Link>
  );
}

export function LandingAccordionItem() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full pl-52">
      {/* Left: text */}
      <div className="w-full lg:w-[380px] flex-shrink-0 text-center lg:text-left">
        <h1
          className="text-5xl lg:text-6xl font-black leading-tight tracking-tight"
          style={{ color: "#1a1a1a", fontFamily: "var(--font-nunito)" }}
        >
          AI Liability
        </h1>
        <p
          className="mt-5 text-lg font-semibold max-w-sm mx-auto lg:mx-0"
          style={{ color: "#4b5563", fontFamily: "var(--font-nunito)" }}
        >
          To what extent should AI companies be held liable for harmful content produced by their models?
        </p>
      </div>

      {/* Right: accordion */}
      <div
        className="w-full flex-1 overflow-x-auto"
        onMouseLeave={() => setActiveIndex(null)}
      >
        <div className="flex flex-row items-center gap-3 p-2 min-w-max mx-auto">
          {accordionItems.map((item, index) => (
            <AccordionItem
              key={item.id}
              item={item}
              isActive={index === activeIndex}
              onMouseEnter={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
