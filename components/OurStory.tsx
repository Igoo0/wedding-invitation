"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import BotanicalDivider from "./BotanicalDivider";

export default function OurStory() {
  return (
    <section className="relative py-24 px-6 bg-paper overflow-hidden">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs tracking-widest2 uppercase text-forest-light">
          Kisah Kami
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl text-forest">
          Perjalanan Cinta Kami
        </h2>
        <BotanicalDivider className="mt-6 mb-16" />
      </div>

      <div className="relative max-w-3xl mx-auto">
        {/* connecting vertical line */}
        <div
          aria-hidden
          className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brass/40 to-transparent sm:-translate-x-1/2"
        />

        <div className="space-y-14 sm:space-y-20">
          {weddingData.ourStory.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={step.title}
                className={`relative grid grid-cols-[auto_1fr] sm:grid-cols-2 gap-6 sm:gap-12 items-center`}
              >
                {/* timeline dot */}
                <span
                  aria-hidden
                  className="absolute left-6 sm:left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-brass ring-4 ring-paper z-10"
                />

                {/* photo */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8 }}
                  className={`col-start-2 sm:col-start-auto ${
                    isEven ? "sm:order-1" : "sm:order-2"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-brass/20 shadow-[0_10px_30px_-15px_rgba(47,59,42,0.35)]">
                    <img
                      src={step.image}
                      alt={step.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* text */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className={`col-start-2 sm:col-start-auto text-left sm:text-right ${
                    isEven ? "sm:order-2 sm:text-left" : "sm:order-1"
                  }`}
                >
                  <span className="inline-block font-script text-2xl text-brass">
                    {step.year}
                  </span>
                  <h3 className="mt-1 font-display text-xl text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/65 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
