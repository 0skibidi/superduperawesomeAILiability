"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollIndicator() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <motion.div
      className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3 pointer-events-none"
      style={{ opacity }}
    >
      <span
        style={{
          fontFamily: "var(--font-nunito)",
          fontSize: "11px",
          letterSpacing: "0.3em",
          color: "#1a1a1a",
          fontWeight: 700,
        }}
      >
        SCROLL
      </span>

      {/* Track */}
      <div
        style={{
          width: "1px",
          height: "56px",
          backgroundColor: "rgba(0,0,0,0.15)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Animated fill */}
        <motion.div
          style={{
            position: "absolute",
            left: 0,
            width: "100%",
            backgroundColor: "#1a1a1a",
          }}
          animate={{
            top: ["-100%", "0%", "100%"],
            height: ["100%", "100%", "100%"],
          }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            repeatDelay: 0.3,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
}
