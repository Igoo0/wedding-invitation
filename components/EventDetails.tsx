"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Navigation, Copy, Check } from "lucide-react";
import { useState } from "react";
import { weddingData } from "@/lib/weddingData";
import BotanicalDivider from "./BotanicalDivider";

function EventCard({
  title,
  time,
  venueName,
  address,
  delay,
}: {
  title: string;
  time: string;
  venueName: string;
  address: string;
  delay: number;
}) {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${venueName}, ${address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — silently ignore */
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay }}
      className="rounded-3xl border border-brass/20 bg-cream p-8 text-left shadow-[0_8px_30px_-15px_rgba(47,59,42,0.25)]"
    >
      <h3 className="font-display text-xl text-forest">{title}</h3>
      <div className="mt-4 flex items-start gap-3 text-sm text-ink/70">
        <Clock size={16} className="mt-0.5 shrink-0 text-brass" />
        <span>{time}</span>
      </div>
      <div className="mt-3 flex items-start gap-3 text-sm text-ink/70">
        <MapPin size={16} className="mt-0.5 shrink-0 text-brass" />
        <span>
          <span className="block text-ink">{venueName}</span>
          {address}
        </span>
      </div>
      <button
        onClick={copyAddress}
        className="mt-5 inline-flex items-center gap-2 text-xs tracking-wide text-forest-light hover:text-forest transition-colors"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? "Alamat disalin" : "Salin alamat"}
      </button>
    </motion.div>
  );
}

export default function EventDetails() {
  const { akad, resepsi, mapEmbedSrc, mapDirectionUrl } = weddingData.event;

  return (
    <section className="relative py-24 px-6 bg-paper">
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs tracking-widest2 uppercase text-forest-light"
        >
          Waktu &amp; Tempat
        </motion.p>
        <BotanicalDivider className="mt-4 mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
          <EventCard
            title={akad.title}
            time={akad.time}
            venueName={akad.venueName}
            address={akad.address}
            delay={0}
          />
          <EventCard
            title={resepsi.title}
            time={resepsi.time}
            venueName={resepsi.venueName}
            address={resepsi.address}
            delay={0.15}
          />
        </div>

        {/* Location integration: live embedded map + direct navigation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mt-8 overflow-hidden rounded-3xl border border-brass/20 shadow-[0_8px_30px_-15px_rgba(47,59,42,0.25)]"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/7] w-full grayscale-[15%] contrast-[1.05]">
            <iframe
              title="Lokasi acara"
              src={mapEmbedSrc}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-cream px-6 py-5">
            <p className="text-sm text-ink/70 text-center sm:text-left">
              Butuh arah menuju lokasi? Buka langsung di aplikasi peta favorit
              Anda.
            </p>
            <a
              href={mapDirectionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 shrink-0 rounded-full bg-forest px-6 py-3 text-sm text-cream hover:bg-forest-dark transition-colors"
            >
              <Navigation size={16} />
              Buka di Google Maps
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
