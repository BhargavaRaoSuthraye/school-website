"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionSplit from '@/components/home/SectionSplit';

const stats = [
  { number: "15", text: "Average no. of students/class" },
  { number: "7:1", text: "Average Student-Teacher Ratio" },
  { number: "20+", text: "Student Nationalities" },
  { number: "10+", text: "Teacher Nationalities" },
  { number: "10+", text: "Acres of Gokul Campus" },
];

export default function VisionMission() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const schoolImages = [
    "https://aspireschools.in/wp-content/uploads/2025/02/2-min-2-scaled.jpg",
    "https://bisuae.ae/wp-content/uploads/2024/03/DSC05069-scaled.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % schoolImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [schoolImages.length]);

  return (
    <section className="bg-[#F7F5F0] py-20 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 mb-20">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center p-6 lg:p-8 text-center rounded shadow-lg bg-[#1E2A62] text-white hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-4xl font-bold mb-3 text-[#C5A059] font-sans">
                {stat.number}
              </div>
              <div className="text-sm font-medium leading-snug">
                {stat.text}
              </div>
            </div>
          ))}
        </div>

        <SectionSplit
          title="Our Vision & Mission"
          imageNode={
            <div className="relative w-full h-full overflow-hidden rounded-l-3xl">
              {schoolImages.map((src, index) => (
                <motion.img
                  key={index}
                  src={src}
                  alt="School experience"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: currentImageIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full object-cover rounded-l-3xl"
                />
              ))}
            </div>
          }
        >
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Vision</h3>
              <p className="text-white/90 leading-relaxed text-base font-sans">
                To establish Gokul School as a leading institution, inspiring each student to reach their full potential as confident, compassionate individuals who will contribute to a better world.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Mission</h3>
              <p className="text-white/90 leading-relaxed text-base font-sans">
                At Gokul School, learning is personalized. We encourage independent thinkers who take responsibility for their own learning, with our full professional support.
              </p>
            </div>
          </div>
        </SectionSplit>
      </div>
    </section>
  );
}
