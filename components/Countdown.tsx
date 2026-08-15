"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(target: string): TimeLeft {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(weddingData.event.isoDate));
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(weddingData.event.isoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Hari", value: timeLeft?.days },
    { label: "Jam", value: timeLeft?.hours },
    { label: "Menit", value: timeLeft?.minutes },
    { label: "Detik", value: timeLeft?.seconds },
  ];

  return (
    <section className="relative py-24 px-6 bg-forest text-cream overflow-hidden">
      <div className="grain absolute inset-0" />
      <div className="relative max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-widest2 uppercase text-brass-light"
        >
          Menghitung Hari
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-3 font-display text-3xl sm:text-4xl"
        >
          Menuju Hari Bahagia
        </motion.h2>

        <div className="mt-12 grid grid-cols-4 gap-3 sm:gap-8 max-w-lg mx-auto">
          {units.map((unit, i) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="w-full aspect-square rounded-2xl border border-brass-light/30 bg-white/5 backdrop-blur-sm flex items-center justify-center">
                <span className="font-display text-2xl sm:text-4xl tabular-nums">
                  {unit.value !== undefined
                    ? String(unit.value).padStart(2, "0")
                    : "--"}
                </span>
              </div>
              <span className="mt-3 text-[10px] sm:text-xs tracking-widest2 uppercase text-cream/60">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
