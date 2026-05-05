"use client";

import Hero from "@/components/home/Hero";
import VisionMission from "@/components/home/VisionMission";
import AboutPreview from "@/components/home/AboutPreview";
import AnnouncementTicker from "@/components/AnnouncementTicker";
import NewsPreview from "@/components/home/NewsPreview";
import CalendarPreview from "@/components/home/CalendarPreview";
import StayConnected from "@/components/home/StayConnected";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen pt-36">
      {/* Premium Announcement Ticker */}
      <AnnouncementTicker />

      <Hero />
      <VisionMission />

      {/* About Preview Section */}
      <AboutPreview />

      {/* News Preview Section */}
      <div className="bg-[#F7F5F0]">
        <NewsPreview />
      </div>

      {/* Calendar Preview Section */}
      <CalendarPreview />

      {/* Stay Connected Section */}
      <StayConnected />
    </div>
  );
}
