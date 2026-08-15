"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/lib/weddingData";
import BotanicalDivider from "./BotanicalDivider";

function Person({
  name,
  fullName,
  parents,
  align,
}: {
  name: string;
  fullName: string;
  parents: string;
  align: "left" | "right";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === "left" ? -24 : 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center text-center max-w-xs"
    >
      <div className="w-24 h-24 rounded-full border border-brass/40 bg-sage/10 flex items-center justify-center mb-5">
        <span className="font-script text-3xl text-forest">
          {name.charAt(0)}
        </span>
      </div>
      <h3 className="font-script text-3xl text-forest">{name}</h3>
      <p className="mt-2 font-display text-sm text-ink/70">{fullName}</p>
      <p className="mt-2 text-xs text-ink/50 leading-relaxed">{parents}</p>
    </motion.div>
  );
}

export default function CoupleSection() {
  const { groomName, groomFullName, groomParents, brideName, brideFullName, brideParents } =
    weddingData.couple;

  return (
    <section className="relative py-24 px-6 bg-paper">
      <div className="max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs tracking-widest2 uppercase text-forest-light"
        >
          Mempelai
        </motion.p>
        <BotanicalDivider className="mt-4 mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-10 sm:gap-6 items-center justify-items-center">
          <Person
            name={groomName}
            fullName={groomFullName}
            parents={groomParents}
            align="left"
          />
          <span className="font-script text-4xl text-brass hidden sm:block">
            &amp;
          </span>
          <Person
            name={brideName}
            fullName={brideFullName}
            parents={brideParents}
            align="right"
          />
        </div>
      </div>
    </section>
  );
}
