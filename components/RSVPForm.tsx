"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2, Check, RotateCcw } from "lucide-react";
import BotanicalDivider from "./BotanicalDivider";

export type Wish = {
  id: string;
  name: string;
  attendance: "hadir" | "tidak_hadir" | "ragu";
  guests: number;
  message: string;
  isAiEnhanced: boolean;
  createdAt: number;
};

const attendanceOptions: { value: Wish["attendance"]; label: string }[] = [
  { value: "hadir", label: "Hadir" },
  { value: "ragu", label: "Mungkin Hadir" },
  { value: "tidak_hadir", label: "Tidak Hadir" },
];

export default function RSVPForm({
  onAddWish,
}: {
  onAddWish: (wish: Wish) => void;
}) {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Wish["attendance"]>("hadir");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [originalMessage, setOriginalMessage] = useState<string | null>(null);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isAiEnhanced, setIsAiEnhanced] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleEnhance = async () => {
    if (!message.trim() || isEnhancing) return;
    setAiError(null);
    setIsEnhancing(true);
    try {
      const res = await fetch("/api/wish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, guestName: name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal memperindah ucapan.");

      setOriginalMessage(message);
      setMessage(data.beautified);
      setIsAiEnhanced(true);
    } catch (err: any) {
      setAiError(err.message || "Terjadi kesalahan. Coba lagi.");
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleRevert = () => {
    if (originalMessage !== null) {
      setMessage(originalMessage);
      setIsAiEnhanced(false);
      setOriginalMessage(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || isSubmitting) return;
    setIsSubmitting(true);

    const wish: Wish = {
      id: crypto.randomUUID(),
      name: name.trim(),
      attendance,
      guests,
      message: message.trim(),
      isAiEnhanced,
      createdAt: Date.now(),
    };

    // Simulated latency for a natural submit feel; replace with a real
    // API call to your backend/database in production.
    await new Promise((r) => setTimeout(r, 500));

    onAddWish(wish);
    setSubmitted(true);
    setIsSubmitting(false);
    setName("");
    setMessage("");
    setOriginalMessage(null);
    setIsAiEnhanced(false);
    setGuests(1);
    setAttendance("hadir");

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="relative py-24 px-6 bg-forest text-cream overflow-hidden">
      <div className="grain absolute inset-0" />
      <div className="relative max-w-xl mx-auto">
        <div className="text-center">
          <p className="text-xs tracking-widest2 uppercase text-brass-light">
            Konfirmasi Kehadiran
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            Kirim Doa &amp; Ucapan
          </h2>
          <BotanicalDivider className="mt-6 mb-10" />
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-brass-light/20 bg-white/5 backdrop-blur-sm p-6 sm:p-8 space-y-6"
        >
          <div>
            <label className="block text-xs tracking-wide text-cream/60 mb-2">
              Nama Anda
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tulis nama lengkap"
              className="w-full rounded-xl bg-white/10 border border-cream/10 px-4 py-3 text-sm placeholder:text-cream/30 focus:outline-none focus:ring-2 focus:ring-brass-light/60 transition"
            />
          </div>

          <div>
            <label className="block text-xs tracking-wide text-cream/60 mb-2">
              Konfirmasi Kehadiran
            </label>
            <div className="grid grid-cols-3 gap-2">
              {attendanceOptions.map((opt) => (
                <button
                  type="button"
                  key={opt.value}
                  onClick={() => setAttendance(opt.value)}
                  className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm transition-colors ${
                    attendance === opt.value
                      ? "bg-brass border-brass text-forest-dark font-medium"
                      : "border-cream/15 text-cream/70 hover:border-brass-light/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {attendance !== "tidak_hadir" && (
            <div>
              <label className="block text-xs tracking-wide text-cream/60 mb-2">
                Jumlah Tamu (termasuk Anda)
              </label>
              <input
                type="number"
                min={1}
                max={6}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-24 rounded-xl bg-white/10 border border-cream/10 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brass-light/60 transition"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs tracking-wide text-cream/60">
                Ucapan &amp; Doa
              </label>
              {isAiEnhanced && (
                <span className="inline-flex items-center gap-1 text-[10px] text-brass-light">
                  <Sparkles size={11} /> Diperindah AI
                </span>
              )}
            </div>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setIsAiEnhanced(false);
                setOriginalMessage(null);
              }}
              placeholder="Tuliskan ucapan dan doa terbaik untuk kedua mempelai..."
              className="w-full resize-none rounded-xl bg-white/10 border border-cream/10 px-4 py-3 text-sm placeholder:text-cream/30 focus:outline-none focus:ring-2 focus:ring-brass-light/60 transition"
            />

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleEnhance}
                disabled={!message.trim() || isEnhancing}
                className="inline-flex items-center gap-2 rounded-full border border-brass-light/50 px-4 py-2 text-xs text-brass-light hover:bg-brass-light/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                {isEnhancing ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Sparkles size={13} />
                )}
                {isEnhancing ? "Merangkai kata..." : "Percantik dengan AI"}
              </button>

              {isAiEnhanced && (
                <button
                  type="button"
                  onClick={handleRevert}
                  className="inline-flex items-center gap-1.5 text-xs text-cream/50 hover:text-cream/80 transition-colors"
                >
                  <RotateCcw size={12} /> Gunakan teks asli
                </button>
              )}
            </div>
            {aiError && (
              <p className="mt-2 text-xs text-red-300">{aiError}</p>
            )}
            <p className="mt-2 text-[11px] text-cream/40 leading-relaxed">
              Fitur ini menggunakan Gemini API untuk merapikan dan
              memperhalus bahasa ucapanmu agar terasa lebih hangat — makna
              aslinya tetap dijaga.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-brass py-3.5 text-sm font-medium text-forest-dark hover:bg-brass-light transition-colors disabled:opacity-60"
          >
            {isSubmitting ? "Mengirim..." : "Kirim Ucapan"}
          </button>

          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 justify-center text-sm text-brass-light"
              >
                <Check size={15} /> Terima kasih, ucapanmu telah terkirim.
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}
