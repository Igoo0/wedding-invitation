"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import BotanicalDivider from "./BotanicalDivider";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      {/* ambient background wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-paper to-cream" />
      <motion.div
        aria-hidden
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sage/10 blur-3xl animate-float"
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-brass/10 blur-3xl animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="relative text-xs tracking-widest2 uppercase text-forest-light font-body"
      >
        Undangan Pernikahan
      </motion.p>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={0.5}
        variants={fadeUp}
        className="relative mt-8"
      >
        <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full p-1.5 bg-gradient-to-br from-brass-light via-brass to-brass-light">
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-cream">
            <img
              src={weddingData.heroPhoto}
              alt={`${weddingData.couple.groomName} & ${weddingData.couple.brideName}`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </motion.div>

      <motion.h1
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1}
        variants={fadeUp}
        className="relative mt-6 font-display text-4xl sm:text-6xl text-forest leading-tight"
      >
        {weddingData.couple.groomName}
        <span className="font-script text-4xl sm:text-6xl text-brass mx-3 sm:mx-4">
          &amp;
        </span>
        {weddingData.couple.brideName}
      </motion.h1>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={2}
        variants={fadeUp}
        className="relative"
      >
        <BotanicalDivider className="mt-8" />
      </motion.div>

      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={3}
        variants={fadeUp}
        className="relative mt-6 max-w-md text-sm sm:text-base text-ink/70 leading-relaxed"
      >
        Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk
        turut hadir dan memberikan doa restu pada hari bahagia kami.
      </motion.p>

      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={4}
        variants={fadeUp}
        className="relative mt-8 font-display text-lg text-forest tracking-wide"
      >
        {weddingData.event.dayName}, {weddingData.event.dateLabel}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-ink/40"
      >
        <span className="text-[10px] tracking-widest2 uppercase">Gulir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-ink/30"
        />
      </motion.div>
    </section>
  );
}
