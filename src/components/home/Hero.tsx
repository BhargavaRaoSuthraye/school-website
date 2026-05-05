"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    "https://sxswedu.com/wp-content/uploads/2018/11/classroom-environment-2093744_1920.jpg",
    "https://www.panoramaed.com/hubfs/iStock-1334049976.jpg",
    "https://www.themanthanschool.co.in/blog/wp-content/uploads/2023/06/Optimal-Learning-Environment-1000x576.jpg",
    "https://www.dpssurat.net/images/infrastructure/general-science2.png"
  ];

  // Auto-Scroll Logic: 4000ms interval
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden bg-transparent">
      {/* Preload and map all images with motion.img */}
      {images.map((src, index) => (
        <motion.img
          key={index}
          src={src}
          alt={`Gokul School Slide ${index + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: (currentSlide % images.length) === index ? 1 : 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="w-full h-full object-cover absolute inset-0 bg-transparent"
        />
      ))}
      
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/30 z-10" />
      
      {/* Centered Overlay Content */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-white mb-6 uppercase tracking-wider drop-shadow-lg"
          style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
        >
          WELCOME TO GOKUL SCHOOL
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-white font-medium max-w-3xl drop-shadow-md mb-10"
          style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.5)" }}
        >
          Inspiring Excellence, Fostering Innovation, and Nurturing Global Leaders in Kurnool.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link 
            href="/admissions" 
            className="px-8 py-4 bg-[#C5A059] text-[#1E2A62] font-bold uppercase tracking-wider hover:bg-white transition-colors duration-300 shadow-lg"
          >
            APPLY NOW
          </Link>
        </motion.div>
      </div>
      
      {/* Carousel Indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-30">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              (currentSlide % images.length) === idx ? "bg-[#C5A059] scale-125" : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
