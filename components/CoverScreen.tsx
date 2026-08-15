"use client";

import { motion, AnimatePresence } from "framer-motion";
import { weddingData } from "@/lib/weddingData";

export default function CoverScreen({
  guestName,
  isOpen,
  onOpen,
}: {
  guestName: string;
  isOpen: boolean;
  onOpen: () => void;
}) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          exit={{ y: "-100%", transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-forest text-cream overflow-hidden"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: `url(${weddingData.coverPhoto})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest via-forest/85 to-forest" />
          <div className="grain absolute inset-0" />

          {/* ambient floating petals */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-brass-light/40"
                style={{ left: `${12 + i * 14}%`, top: `${10 + (i % 3) * 25}%` }}
                animate={{ y: [0, -18, 0], opacity: [0.2, 0.6, 0.2] }}
                transition={{
                  duration: 6 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4,
                }}
              />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-16 text-[11px] tracking-widest2 uppercase text-brass-light font-body"
          >
            The Wedding Of
          </motion.p>

          <div className="flex flex-col items-center text-center px-6">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="font-script text-6xl sm:text-7xl leading-tight text-shimmer"
            >
              {weddingData.couple.groomName} &amp; {weddingData.couple.brideName}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-8 border border-brass-light/40 rounded-2xl px-6 py-5 max-w-xs bg-white/5 backdrop-blur-sm"
            >
              <p className="text-[11px] tracking-widest2 uppercase text-cream/60">
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className="font-display text-xl mt-2 text-cream">
                {guestName || "Tamu Undangan"}
              </p>
            </motion.div>
          </div>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpen}
            className="mb-16 group flex items-center gap-3 rounded-full border border-brass-light/60 px-8 py-3 text-sm tracking-wide text-cream hover:bg-brass hover:border-brass hover:text-forest transition-colors duration-300"
          >
            <EnvelopeIcon />
            Buka Undangan
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function EnvelopeIcon() {
  return (
    <motion.svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      animate={{ y: [0, -2, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </motion.svg>
  );
}
