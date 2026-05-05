import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function NewsPreview() {
  const newsItems = [
    {
      id: 1,
      title: "Cricket Championship Winners",
      date: "12 May, 2026",
      category: "Sports",
      summary: "Our junior team showed exceptional skill and sportsmanship at the annual tournament.",
      image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&h=600&fit=crop",
      link: "/news/cricket-winners"
    },
    {
      id: 2,
      title: "Science Exhibition Winners",
      date: "10 May, 2026",
      category: "Exhibitions",
      summary: "Congratulations to our high school students who secured first place at the Regional Science Fair.",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&h=600&fit=crop",
      link: "/news/science-exhibition"
    },
    {
      id: 3,
      title: "Annual Sports Day 2026",
      date: "8 May, 2026",
      category: "Sports",
      summary: "Join us for a spectacular display of athletic prowess and team spirit at our upcoming Annual Sports Day.",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&h=600&fit=crop",
      link: "/news/annual-sports-day"
    }
  ];

  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className="text-[#C5A059] text-xl leading-none">◆◆</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#1E2A62] tracking-wide">
            School News
          </h2>
          <span className="text-[#C5A059] text-xl leading-none">◆◆</span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {newsItems.map((news, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col">
              {/* Image Container */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={news.image} 
                  alt={news.title}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&h=600&fit=crop"; }}
                  className="w-full h-48 object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <p className="text-[#C5A059] font-bold text-sm mb-3 uppercase tracking-wider">{news.date}</p>
                <h3 className="text-2xl font-serif font-bold text-[#1E2A62] mb-4 group-hover:text-[#C5A059] transition-colors leading-tight">
                  {news.title}
                </h3>
                <p className="text-gray-600 mb-6 flex-grow line-clamp-3">
                  {news.summary}
                </p>
                <Link href={news.link} className="inline-flex items-center text-[#1E2A62] font-bold hover:text-[#C5A059] transition-colors uppercase tracking-wider text-sm mt-auto">
                  Read More <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="text-center">
          <Link 
            href="/news" 
            className="inline-block bg-[#1E2A62] text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-[#C5A059] transition-colors duration-300 shadow-md"
          >
            Show All News
          </Link>
        </div>

      </div>
    </section>
  );
}
