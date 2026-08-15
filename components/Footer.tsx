"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import BotanicalDivider from "./BotanicalDivider";

export default function Footer() {
  return (
    <footer className="relative py-24 px-6 bg-forest-dark text-cream text-center overflow-hidden">
      <div className="grain absolute inset-0" />
      <div className="relative max-w-lg mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-lg leading-relaxed text-cream/80"
          dir="rtl"
        >
          {weddingData.quote.arabic}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-4 text-sm text-cream/60 leading-relaxed italic"
        >
          {weddingData.quote.translation}
        </motion.p>
        <p className="mt-2 text-xs text-brass-light tracking-wide">
          {weddingData.quote.source}
        </p>

        <BotanicalDivider className="my-10" flip />

        <p className="font-script text-4xl text-cream">
          {weddingData.couple.groomName} &amp; {weddingData.couple.brideName}
        </p>
        <p className="mt-6 text-xs text-cream/40 max-w-xs mx-auto leading-relaxed">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
        </p>
      </div>
    </footer>
  );
}
