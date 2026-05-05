"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const categories = ["All News", "Sports", "Achievements", "Events", "Announcements"];

const allNewsData = [
  {
    id: 1,
    category: "Sports",
    title: "Junior Cricket Viper Cup",
    date: "12 May, 2026",
    summary: "Our junior team showed exceptional skill and sportsmanship at the annual tournament.",
    img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800&fit=crop"
  },
  {
    id: 2,
    category: "Achievements",
    title: "Science Exhibition Winners",
    date: "05 May, 2026",
    summary: "Congratulations to our high school students who secured first place at the Regional Science Fair.",
    img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&fit=crop"
  },
  {
    id: 3,
    category: "Sports",
    title: "Annual Sports Meet 2026",
    date: "28 Apr, 2026",
    summary: "Join us for a spectacular display of athletic prowess and team spirit at our upcoming Annual Sports Day.",
    img: "https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=800&fit=crop"
  },
  {
    id: 4,
    category: "Events",
    title: "Class of 2026 Signing Off",
    date: "20 Apr, 2026",
    summary: "An emotional farewell to our graduating seniors as they prepare for the next chapter of their lives.",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&fit=crop"
  },
  {
    id: 5,
    category: "Events",
    title: "Learning Beyond the Classroom",
    date: "15 Apr, 2026",
    summary: "Students engaged in immersive outdoor learning experiences during this year's nature retreat.",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&fit=crop"
  },
  {
    id: 6,
    category: "Achievements",
    title: "Visual Art Program Showcase",
    date: "10 Apr, 2026",
    summary: "At Gokul School, the visual art program is a space where students explore, experiment, and express themselves.",
    img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&fit=crop"
  },
  {
    id: 7,
    category: "Events",
    title: "AMIS Music Festival",
    date: "02 Apr, 2026",
    summary: "It was an absolute joy to see our students participate in the AMIS Junior Honor Choir and Ensemble.",
    img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&fit=crop"
  },
  {
    id: 8,
    category: "Announcements",
    title: "New Library Wing Opens",
    date: "25 Mar, 2026",
    summary: "We are thrilled to announce the opening of our newly expanded library, featuring over 10,000 new volumes.",
    img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&fit=crop"
  },
  {
    id: 9,
    category: "Announcements",
    title: "Alumni Guest Lecture Series",
    date: "18 Mar, 2026",
    summary: "Distinguished alumni return to share their career journeys and inspire our graduating class.",
    img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&fit=crop"
  },
  {
    id: 10,
    category: "Sports",
    title: "Swim Gala Highlights",
    date: "10 Mar, 2026",
    summary: "The atmosphere at the pool was lively, showcasing the very best of our young swimmers.",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&fit=crop"
  }
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All News");

  const filteredNews = activeCategory === "All News" 
    ? allNewsData 
    : allNewsData.filter(item => item.category === activeCategory);

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1E2A62] mb-4">
            School News
          </h1>
          <div className="h-1 w-24 bg-[#C5A059]"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-32">
              <h3 className="text-xl font-bold text-[#1E2A62] mb-6 border-b pb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.map((cat, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-bold ${
                        activeCategory === cat 
                        ? "bg-[#1E2A62] text-white shadow-md" 
                        : "text-gray-600 hover:bg-[#F7F5F0] hover:text-[#1E2A62]"
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Content Grid */}
          <div className="lg:w-3/4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredNews.map((news) => (
                <div key={news.id} className="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col border border-gray-100">
                  {/* Image Container */}
                  <div className="h-56 overflow-hidden relative bg-gray-100">
                    <img 
                      src={news.img} 
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-[#C5A059] text-[#1E2A62] text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md">
                      {news.category}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-8 flex flex-col flex-grow">
                    <p className="text-[#C5A059] font-bold text-sm mb-3 uppercase tracking-wider">{news.date}</p>
                    <h3 className="text-2xl font-serif font-bold text-[#1E2A62] mb-4 group-hover:text-[#C5A059] transition-colors leading-tight">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 mb-6 flex-grow line-clamp-3 leading-relaxed">
                      {news.summary}
                    </p>
                    <Link href={`#`} className="inline-flex items-center text-[#1E2A62] font-bold hover:text-[#C5A059] transition-colors uppercase tracking-wider text-sm mt-auto">
                      Read More <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}

              {filteredNews.length === 0 && (
                <div className="col-span-1 md:col-span-2 py-20 text-center">
                  <p className="text-xl text-gray-500 font-medium">No news found in this category.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
