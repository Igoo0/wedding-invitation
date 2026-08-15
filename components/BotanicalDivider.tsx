"use client";

import { motion } from "framer-motion";

/**
 * The signature visual motif of the invitation: a single continuous
 * hand-drawn botanical line that "grows" into view as it enters the
 * viewport. Reused across sections as a quiet, recurring thread that
 * ties the page together — echoing the idea of two lives intertwining.
 */
export default function BotanicalDivider({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex justify-center pointer-events-none select-none ${className}`}
    >
      <motion.svg
        width="220"
        height="56"
        viewBox="0 0 220 56"
        fill="none"
        className={flip ? "scale-x-[-1]" : ""}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
      >
        <motion.path
          d="M4 28C40 8 70 48 110 28C150 8 180 48 216 28"
          stroke="#B08D53"
          strokeWidth="1.1"
          strokeLinecap="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 1.6, ease: "easeInOut" },
            },
          }}
        />
        <motion.circle
          cx="110"
          cy="28"
          r="3"
          fill="#B08D53"
          variants={{
            hidden: { scale: 0, opacity: 0 },
            visible: {
              scale: 1,
              opacity: 1,
              transition: { delay: 1.2, duration: 0.5 },
            },
          }}
        />
      </motion.svg>
    </div>
  );
}
