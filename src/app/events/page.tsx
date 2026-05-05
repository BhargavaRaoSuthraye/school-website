import React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'Events | Gokul School',
  description: 'View the academic and event calendar for Gokul School.',
};

const eventsList = [
  { day: "4", month: "MAY", weekday: "MON", title: "MAP Testing - Grades 6-8", dateStr: "5/4/2026 – 5/8/2026" },
  { day: "5", month: "MAY", weekday: "TUE", title: "MAP Testing - Grades 6-8", dateStr: "5/4/2026 – 5/8/2026" },
  { day: "6", month: "MAY", weekday: "WED", title: "ES Three-Way Conferences", dateStr: "" },
  { day: "6", month: "MAY", weekday: "WED", title: "MAP Testing - Grades 6-8", dateStr: "5/4/2026 – 5/8/2026" },
  { day: "7", month: "MAY", weekday: "THU", title: "MAP Testing - Grades 6-8", dateStr: "5/4/2026 – 5/8/2026" },
  { day: "8", month: "MAY", weekday: "FRI", title: "MAP Testing - Grades 6-8", dateStr: "5/4/2026 – 5/8/2026" },
  { day: "16", month: "MAY", weekday: "SAT", title: "EOY Community Presentation & BBQ", dateStr: "" },
];

export default function EventsPage() {
  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1E2A62] mb-12">
          Events
        </h1>

        <div className="bg-white p-8 md:p-12 shadow-xl flex flex-col lg:flex-row gap-12 border-t-8 border-[#1E2A62]">
          
          {/* Left Column: Events List */}
          <div className="flex-grow lg:w-2/3">
            
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-8 border-b pb-4">
              <div className="flex items-center gap-4">
                <div className="flex bg-gray-100 rounded border border-gray-300 overflow-hidden">
                  <button className="px-3 py-2 hover:bg-gray-200 border-r border-gray-300 transition-colors" aria-label="Previous Month">
                    <ChevronLeft className="w-5 h-5 text-[#1E2A62]" />
                  </button>
                  <button className="px-3 py-2 hover:bg-gray-200 transition-colors" aria-label="Next Month">
                    <ChevronRight className="w-5 h-5 text-[#1E2A62]" />
                  </button>
                </div>
                <h2 className="text-2xl font-bold font-sans text-[#1E2A62]">May 2026</h2>
              </div>
              <div className="hidden md:flex gap-6 text-sm font-bold text-[#1E2A62] underline underline-offset-4">
                <button className="hover:text-[#C5A059] transition-colors">Print</button>
                <button className="hover:text-[#C5A059] transition-colors">Year Overview</button>
                <button className="hover:text-[#C5A059] transition-colors">Subscribe</button>
              </div>
            </div>

            {/* List */}
            <div className="space-y-10">
              {eventsList.map((evt, idx) => (
                <div key={idx} className="flex gap-6 md:gap-10 items-start group">
                  {/* Date Block */}
                  <div className="flex flex-col items-center justify-center min-w-[70px] border-r-4 border-transparent group-hover:border-[#C5A059] pr-6 transition-colors">
                    <span className="text-sm font-bold text-[#1E2A62] uppercase tracking-widest">{evt.month}</span>
                    <span className="text-5xl font-bold text-[#1E2A62] leading-none my-1">{evt.day}</span>
                    <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">{evt.weekday}</span>
                  </div>
                  
                  {/* Details Block */}
                  <div className="pt-2">
                    <Link href="#" className="text-xl md:text-2xl font-bold text-[#1E2A62] hover:text-[#C5A059] hover:underline underline-offset-4 decoration-[#C5A059] transition-colors">
                      {evt.title}
                    </Link>
                    {evt.dateStr && (
                      <p className="text-sm text-gray-600 mt-2 font-medium">{evt.dateStr}</p>
                    )}
                    <span className="inline-block mt-3 text-xs font-bold bg-[#F7F5F0] text-[#1E2A62] px-3 py-1.5 rounded-full border border-[#C5A059]/30">
                      Gokul Calendar
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Sidebar Widget */}
          <div className="lg:w-1/3 flex flex-col gap-12">
            
            {/* Calendar Grid Widget */}
            <div>
              <h3 className="text-center font-bold text-[#1E2A62] mb-4 text-lg">Events in May 2026</h3>
              <div className="bg-white border shadow-md">
                {/* Days Header */}
                <div className="grid grid-cols-7 text-center font-bold text-xs bg-gray-50 py-3 border-b border-gray-200">
                  <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
                </div>
                {/* Dates Grid (Mockup for May 2026) */}
                <div className="grid grid-cols-7 text-center text-sm font-medium">
                  {[26,27,28,29,30,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,1,2,3,4,5,6].map((day, i) => {
                    const isMay = i >= 5 && i <= 35;
                    const isEvent = isMay && [4,5,6,7,8,16].includes(day);
                    return (
                      <div key={i} className={`py-3 border-b border-r border-gray-100 ${!isMay ? 'text-gray-300 bg-gray-50' : 'text-[#1E2A62] hover:bg-[#F7F5F0] cursor-pointer transition-colors'} ${day === 3 && isMay ? 'bg-gray-200 font-bold' : ''}`}>
                        <span className="block">{day}</span>
                        {isEvent && <span className="block w-1.5 h-1.5 bg-[#C5A059] rounded-full mx-auto mt-1"></span>}
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="flex justify-between mt-4 text-sm font-bold text-[#1E2A62] underline underline-offset-4">
                <button className="hover:text-[#C5A059] transition-colors">Today</button>
                <button className="hover:text-[#C5A059] transition-colors">Calendar View</button>
              </div>
            </div>

            {/* Calendars Filter */}
            <div>
              <h3 className="font-bold text-[#1E2A62] mb-4 text-lg">Calendars</h3>
              <div className="space-y-3 text-sm border p-6 bg-gray-50 rounded shadow-inner">
                <label className="flex items-center gap-3 cursor-pointer p-3 bg-white border border-[#C5A059] shadow-sm rounded text-[#1E2A62] font-bold transition-all hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="accent-[#1E2A62] w-5 h-5" />
                  Gokul Calendar
                </label>
                <label className="flex items-center gap-3 cursor-pointer p-3 text-gray-600 hover:bg-white border border-transparent hover:border-gray-200 hover:shadow-sm rounded font-medium transition-all">
                  <input type="checkbox" className="w-5 h-5 accent-gray-400" />
                  Internal Calendar
                </label>
              </div>
              <div className="text-right mt-3 text-xs font-bold text-[#1E2A62] underline underline-offset-4">
                <button className="hover:text-[#C5A059] transition-colors">Select all</button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
