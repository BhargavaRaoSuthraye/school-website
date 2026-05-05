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

export default function InfoTicker() {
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
    <section className="w-full bg-[#F7F5F0] border-y-2 border-[#C5A059]/30 mt-0 pt-0 -mt-2">
      <div className="w-full px-10">
        <div
          className="h-16 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            className="flex items-center gap-10 whitespace-nowrap min-w-[200%]"
            animate={controls}
          >
            {tickerTrack.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.title}-${index}`}
                  className="flex items-center gap-2"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#C5A059]/10 text-[#C5A059]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-base font-semibold text-[#1E2A62] font-sans">
                    <span className="font-semibold text-[#1E2A62]">{item.title}:</span> {item.text}
                  </span>
                  {index < tickerTrack.length - 1 && (
                    <span className="text-[#C5A059]">|</span>
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
