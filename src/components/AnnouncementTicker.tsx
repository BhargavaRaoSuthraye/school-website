"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Megaphone, Calendar, PartyPopper, LucidePalmtree, Building2 } from "lucide-react";

const tickerItems = [
  {
    title: "Announcements",
    text: "Admissions Open 2026-27 | New Academic Year Updates",
    icon: Megaphone,
  },
  {
    title: "Exam Updates",
    text: "SSC Board Exam Schedule | Results Release Info",
    icon: Calendar,
  },
  {
    title: "Events",
    text: "Annual Day | Sports Day | Science Fair",
    icon: PartyPopper,
  },
  {
    title: "Holidays",
    text: "Dasara, Sankranti, and Summer Vacation Holidays",
    icon: LucidePalmtree,
  },
  {
    title: "General",
    text: "New Robotics Lab | Best School Award 2026",
    icon: Building2,
  },
];

const tickerTrack = [...tickerItems, ...tickerItems];

export default function AnnouncementTicker() {
  const controls = useAnimation();
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      controls.stop();
      return;
    }

    controls.start({
      x: ["0%", "-50%"],
      transition: {
        repeat: Infinity,
        duration: 45,
        ease: "linear",
      },
    });
  }, [controls, isPaused]);

  return (
    <section className="announcement-ticker fixed top-[152px] left-0 w-full z-50 mt-0 pt-0 h-16 bg-[#F7F5F0] border-y-2 border-[#C5A059]/30">
      <div className="mx-auto flex h-full max-w-6xl items-center px-10">
        <motion.div
          className="flex h-full items-center gap-10 whitespace-nowrap min-w-[200%]"
          animate={controls}
        >
          {tickerTrack.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={`${item.title}-${index}`} className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#C5A059]/10 text-[#C5A059]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-base font-semibold text-[#1E2A62] font-sans">
                  <span className="font-semibold text-[#1E2A62]">{item.title}:</span> {item.text}
                </span>
                <span className="text-[#C5A059]">|</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
