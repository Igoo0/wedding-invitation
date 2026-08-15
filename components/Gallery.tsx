"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { weddingData } from "@/lib/weddingData";
import BotanicalDivider from "./BotanicalDivider";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative py-24 px-6 bg-forest-dark">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs tracking-widest2 uppercase text-brass-light">
          Galeri
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl text-cream">
          Momen Kami
        </h2>
        <BotanicalDivider className="mt-6 mb-12" flip />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {weddingData.gallery.map((src, i) => (
            <motion.button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className={`relative overflow-hidden rounded-2xl border border-cream/10 group ${
                i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
              }`}
            >
              <img
                src={src}
                alt={`Momen ${i + 1}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/20 transition-colors duration-300" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-6"
          >
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              src={weddingData.gallery[active]}
              alt="Momen"
              className="max-h-[85vh] max-w-full rounded-2xl object-contain"
            />
            <button
              onClick={() => setActive(null)}
              aria-label="Tutup"
              className="absolute top-6 right-6 text-cream/80 hover:text-cream"
            >
              <X size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
