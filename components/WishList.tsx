"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Users, HelpCircle, XCircle } from "lucide-react";
import type { Wish } from "./RSVPForm";
import BotanicalDivider from "./BotanicalDivider";

const attendanceMeta: Record<
  Wish["attendance"],
  { label: string; icon: React.ReactNode; color: string }
> = {
  hadir: {
    label: "Akan hadir",
    icon: <Users size={12} />,
    color: "text-forest-light",
  },
  ragu: {
    label: "Mungkin hadir",
    icon: <HelpCircle size={12} />,
    color: "text-brass",
  },
  tidak_hadir: {
    label: "Tidak dapat hadir",
    icon: <XCircle size={12} />,
    color: "text-ink/40",
  },
};

export default function WishList({ wishes }: { wishes: Wish[] }) {
  return (
    <section className="relative py-24 px-6 bg-cream">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-xs tracking-widest2 uppercase text-forest-light">
          Ucapan &amp; Doa
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl text-forest">
          Dari Keluarga &amp; Sahabat
        </h2>
        <BotanicalDivider className="mt-6 mb-12" />

        {wishes.length === 0 ? (
          <p className="text-sm text-ink/50 italic">
            Jadilah yang pertama mengirimkan ucapan dan doa.
          </p>
        ) : (
          <div className="space-y-4 text-left max-h-[520px] overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {wishes
                .slice()
                .reverse()
                .map((wish) => {
                  const meta = attendanceMeta[wish.attendance];
                  return (
                    <motion.div
                      key={wish.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="rounded-2xl border border-brass/15 bg-paper p-5 shadow-[0_6px_20px_-14px_rgba(47,59,42,0.4)]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display text-base text-forest">
                          {wish.name}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] ${meta.color}`}
                        >
                          {meta.icon}
                          {meta.label}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-ink/75 leading-relaxed">
                        {wish.message}
                      </p>
                      {wish.isAiEnhanced && (
                        <span className="mt-3 inline-flex items-center gap-1 text-[10px] text-brass">
                          <Sparkles size={10} /> Diperindah dengan AI
                        </span>
                      )}
                    </motion.div>
                  );
                })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
