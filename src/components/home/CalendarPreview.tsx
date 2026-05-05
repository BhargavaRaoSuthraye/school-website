import React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarPreview() {
  const events = [
    { day: "4", month: "May", title: "MAP Testing - Grades 6-8" },
    { day: "5", month: "May", title: "MAP Testing - Grades 6-8" },
    { day: "6", month: "May", title: "ES Three-Way Conferences" }
  ];

  return (
    <section className="bg-[#F7F5F0] py-20 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1E2A62] py-16 px-8 md:px-12 rounded-3xl shadow-lg text-center relative">
        
        {/* Title */}
        <div className="flex items-center justify-center gap-4 mb-20">
          <span className="text-[#C5A059] text-xl leading-none">◆◆</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-wide">
            Gokul School Calendar
          </h2>
          <span className="text-[#C5A059] text-xl leading-none">◆◆</span>
        </div>

        {/* Events Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 mb-20">
          {events.map((event, idx) => (
            <div key={idx} className="flex flex-col items-center group cursor-pointer">
              
              {/* Dual Diamond Date */}
              <div className="flex items-center justify-center mb-10 h-24">
                {/* Left Diamond (Number) */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#C5A059] rotate-45 flex items-center justify-center relative z-10 translate-x-2 shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <span className="-rotate-45 text-[#1E2A62] font-bold text-2xl sm:text-3xl">{event.day}</span>
                </div>
                {/* Right Diamond (Month) */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#C5A059] rotate-45 flex items-center justify-center relative z-0 -translate-x-2 shadow-lg group-hover:scale-105 transition-transform duration-300 delay-75">
                  <span className="-rotate-45 text-[#1E2A62] font-bold text-lg sm:text-xl">{event.month}</span>
                </div>
              </div>

              {/* Event Title */}
              <h3 className="text-white text-xl sm:text-2xl font-bold font-sans max-w-[250px] leading-snug group-hover:text-[#C5A059] transition-colors duration-300">
                {event.title}
              </h3>
              
            </div>
          ))}
        </div>

        {/* Navigation Button */}
        <div className="flex items-center justify-center gap-6 mt-4">
          <button className="text-white hover:text-[#C5A059] bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-full" aria-label="Previous events">
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <Link 
            href="/events" 
            className="bg-white text-[#1E2A62] px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-[#C5A059] hover:text-white transition-colors duration-300 shadow-md"
          >
            Show All Events
          </Link>
          
          <button className="text-white hover:text-[#C5A059] bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-full" aria-label="Next events">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        </div>
      </div>
    </section>
  );
}
