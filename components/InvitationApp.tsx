"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import CoverScreen from "@/components/CoverScreen";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import CoupleSection from "@/components/CoupleSection";
import OurStory from "@/components/OurStory";
import Gallery from "@/components/Gallery";
import EventDetails from "@/components/EventDetails";
import RSVPForm, { Wish } from "@/components/RSVPForm";
import WishList from "@/components/WishList";
import Footer from "@/components/Footer";

const STORAGE_KEY = "wedding-wishes";

export default function InvitationApp() {
  const searchParams = useSearchParams();
  const guestName = decodeURIComponent(searchParams.get("to") || "").replace(
    /\+/g,
    " "
  );

  const [isOpen, setIsOpen] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>([]);

  // Lock scroll while the cover screen is showing
  useEffect(() => {
    document.body.style.overflow = isOpen ? "auto" : "hidden";
  }, [isOpen]);

  // Load previously submitted wishes from this browser (demo persistence;
  // swap for a real database in production so all guests share one list)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setWishes(JSON.parse(saved));
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  const handleAddWish = (wish: Wish) => {
    setWishes((prev) => {
      const next = [...prev, wish];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable — wish still shows for this session */
      }
      return next;
    });
  };

  return (
    <main className="relative">
      <CoverScreen
        guestName={guestName}
        isOpen={isOpen}
        onOpen={() => setIsOpen(true)}
      />
      <Hero />
      <Countdown />
      <CoupleSection />
      <OurStory />
      <Gallery />
      <EventDetails />
      <RSVPForm onAddWish={handleAddWish} />
      <WishList wishes={wishes} />
      <Footer />
    </main>
  );
}
