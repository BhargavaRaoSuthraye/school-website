"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Home, MessageCircle, BookOpen, Eye, Users, MapPin, Award } from 'lucide-react';

export default function AboutPage() {
  const [visionSlideIndex, setVisionSlideIndex] = useState(0);
  const visionImages = [
    'https://aspireschools.in/wp-content/uploads/2025/02/2-min-2-scaled.jpg',
    'https://bisuae.ae/wp-content/uploads/2024/03/DSC05069-scaled.jpg',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setVisionSlideIndex((prev) => (prev + 1) % visionImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [visionImages.length]);

  return (
    <div className="bg-[#F9F7F3] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[70%_30%]">
          <main className="space-y-10">
            <section id="about" className="rounded-[2rem] bg-white p-10 shadow-[0_30px_80px_rgba(16,26,69,0.08)] border border-white/90">
              <div className="space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059] mb-3">About Gokul School</p>
                  <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#0D1332] leading-tight">
                    A premium academic experience shaped for modern learners.
                  </h1>
                </div>
                <p className="max-w-3xl text-gray-700 leading-relaxed text-base">
                  Gokul School is a co-educational day school in Kurnool offering a rigorous academic program, rich extracurricular experiences, and a welcoming community culture. Our campus combines modern facilities with student-centered learning.
                </p>
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="h-72 rounded-2xl overflow-hidden shadow-md">
                    <img
                      src="https://gokulschool.com/images/about/school.jpg"
                      alt="Gokul School campus exterior"
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  </div>
                  <div className="h-72 rounded-2xl overflow-hidden shadow-md">
                    <img
                      src="https://t4.ftcdn.net/jpg/16/18/37/91/360_F_1618379117_GnheehfeH1NsWlGlXJstQzw3idExt4Oc.jpg"
                      alt="Students in a campus courtyard"
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section id="message" className="rounded-[2rem] bg-white p-10 shadow-[0_30px_80px_rgba(16,26,69,0.08)] border border-white/90">
              <div className="grid gap-8 lg:grid-cols-[0.95fr_0.8fr] items-center">
                <div className="space-y-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059]">Message from the Head</p>
                  <h2 className="text-3xl font-serif font-bold text-[#0D1332]">Leadership grounded in care and academic ambition.</h2>
                  <p className="text-gray-700 leading-relaxed text-base">
                    Our Head of School leads Gokul with a clear commitment to nurturing confident, curious learners. We believe in creating an inspiring environment where every student is supported to reach their full potential.
                  </p>
                  <p className="text-gray-700 leading-relaxed text-base">
                    Through purposeful teaching, modern facilities, and a close-knit community, Gokul School empowers students to grow with integrity and purpose.
                  </p>
                </div>
                <div className="rounded-[2rem] bg-[#F7F5F0] p-6 shadow-lg border border-white/90">
                  <div className="flex items-center gap-6">
                    <div className="h-28 w-28 rounded-full overflow-hidden border-4 border-[#C5A059] shadow-xl">
                      <img
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&fit=crop"
                        alt="Head of School portrait"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xl font-semibold text-[#0D1332]">Ms. Kavya Reddy</p>
                      <p className="text-sm uppercase tracking-[0.2em] text-[#C5A059] mt-1">Head of School</p>
                    </div>
                  </div>
                  <blockquote className="mt-6 rounded-3xl bg-white p-6 text-gray-700 leading-relaxed shadow-sm">
                    “Every child deserves a place where curiosity is celebrated, resilience is built, and success is defined by growth.”
                  </blockquote>
                </div>
              </div>
            </section>

            <section id="vision" className="rounded-[2rem] bg-white p-10 shadow-[0_30px_80px_rgba(16,26,69,0.08)] border border-white/90">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059]">Vision, Mission and Guiding Principles</p>
                <h2 className="text-3xl font-serif font-bold text-[#0D1332]">A values-led education with modern purpose.</h2>
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-[#F7F5F0] p-6 shadow-lg border border-white/80">
                      <h3 className="text-xl font-semibold text-[#0D1332]">Vision</h3>
                      <p className="mt-3 text-gray-700 leading-relaxed">
                        To inspire thoughtful, confident leaders who approach learning with curiosity, creativity, and compassion.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#F7F5F0] p-6 shadow-lg border border-white/80">
                      <h3 className="text-xl font-semibold text-[#0D1332]">Mission</h3>
                      <p className="mt-3 text-gray-700 leading-relaxed">
                        To provide a balanced program where academic excellence, personal growth, and global citizenship flourish together.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-md border border-white/80">
                    <img
                      src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&h=800&fit=crop"
                      alt="Students collaborating in classroom"
                      className="w-full h-full object-cover rounded-2xl shadow-md"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section id="overview" className="rounded-[2rem] bg-white p-10 shadow-[0_30px_80px_rgba(16,26,69,0.08)] border border-white/90">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059]">Overview</p>
                <h2 className="text-3xl font-serif font-bold text-[#0D1332]">The academic heart of Kurnool.</h2>
                <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] items-start">
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p>
                      Our curriculum blends foundational skills with innovative inquiry, preparing students for both national and international pathways. Small class sizes, modern labs, and supportive mentors create a truly premium learning environment.
                    </p>
                    <p>
                      Beyond the classroom, our students engage in sports, arts, community service, and leadership initiatives that build confidence and character.
                    </p>
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-white/80">
                    <img
                      src="https://images.unsplash.com/photo-1498079022511-d15614cb1c02?q=80&w=1200&fit=crop"
                      alt="School campus building"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section id="board" className="rounded-[2rem] bg-white p-10 shadow-[0_30px_80px_rgba(16,26,69,0.08)] border border-white/90">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059]">School Board</p>
                <h2 className="text-3xl font-serif font-bold text-[#0D1332]">Leadership shaped by experience.</h2>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {[
                    { name: 'Dr. Anjali Sharma', role: 'Chairperson', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&fit=crop' },
                    { name: 'Mr. Rajiv Menon', role: 'Board Director', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&fit=crop' },
                    { name: 'Ms. Priya Kulkarni', role: 'Academic Advisor', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&fit=crop' },
                    { name: 'Mr. Sameer Rao', role: 'Finance Trustee', image: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=800&fit=crop' },
                    { name: 'Ms. Deepa Iyer', role: 'Parent Representative', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&fit=crop' },
                    { name: 'Mr. Arjun Desai', role: 'Community Liaison', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&fit=crop' },
                  ].map((member) => (
                    <div key={member.name} className="rounded-[2rem] bg-[#F7F5F0] p-6 shadow-lg border border-white/80 text-center">
                      <div className="mx-auto mb-5 h-32 w-32 overflow-hidden rounded-full border-4 border-[#C5A059] shadow-xl">
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                      </div>
                      <p className="text-xl font-semibold text-[#0D1332]">{member.name}</p>
                      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#C5A059]">{member.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="campus" className="rounded-[2rem] bg-white p-10 shadow-[0_30px_80px_rgba(16,26,69,0.08)] border border-white/90">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059]">Campus</p>
                <h2 className="text-3xl font-serif font-bold text-[#0D1332]">Facilities & Labs</h2>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {[
                    { label: 'Science Labs', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2NpZW5jZSUyMGxhYnxlbnwwfHwwfHx8MA%3D%3D' },
                    { label: 'Sports Arena', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600&h=400&fit=crop' },
                    { label: 'Creative Studios', image: 'https://www.adaniinternationalschool.org/-/media/Project/Adani-International-School/Home-page/Infrastructure/INFRA-Phase3/Mweb-Infra/Art-room/Art-Room/Art-Room-activity-Animal-page/Art-Room-activity-Animal-page-3.ashx' },
                    { label: 'Classroom Spaces', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&fit=crop' },
                    { label: 'Library & Media', image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=600&h=400&fit=crop' },
                    { label: 'Outdoor Campus', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1000&fit=crop' },
                  ].map((spot) => (
                    <div key={spot.label} className="group relative overflow-hidden rounded-[2rem] shadow-lg border border-white/80">
                      <img
                        src={spot.image}
                        alt={spot.label}
                        className="w-full h-80 object-cover rounded-2xl shadow-md transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1332]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
                      <div className="absolute left-5 bottom-5 rounded-full bg-[#C5A059] px-4 py-2 text-sm font-semibold text-white shadow-lg">
                        {spot.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </main>

          <aside className="order-first lg:order-last rounded-[2rem] bg-gradient-to-b from-[#0D1332] to-[#1a2556] p-8 shadow-[0_30px_80px_rgba(16,26,69,0.18)] text-white lg:sticky lg:top-24 relative overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 h-40 opacity-10 bg-[radial-gradient(circle_at_bottom_right,_rgba(197,160,89,0.25),_transparent_55%)]" />
            <div className="absolute right-4 bottom-24 h-28 w-28 rounded-full border border-white/10 opacity-20" />
            <div className="relative mb-8">
              <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059] font-semibold">About Gokul</p>
              <h2 className="mt-4 text-2xl font-serif font-bold text-white uppercase">Explore About</h2>
            </div>
            <nav className="space-y-3 text-sm tracking-wide font-medium">
              <Link href="/" className="flex items-center gap-3 rounded-2xl px-5 py-3 text-sm text-white hover:bg-white/10 hover:text-[#C5A059] hover:border-l-4 hover:border-[#C5A059] transition-all duration-200 transform hover:translate-x-2">
                <Home className="h-4 w-4" />
                Home
              </Link>
              <a href="#about" className="flex items-center gap-3 rounded-2xl bg-[#C5A059] px-6 py-3 text-sm font-semibold text-white border-l-4 border-[#C5A059]">
                <BookOpen className="h-4 w-4" />
                About Us
              </a>
              <a href="#message" className="flex items-center gap-3 rounded-2xl px-5 py-3 text-sm text-white hover:bg-white/10 hover:text-[#C5A059] hover:border-l-4 hover:border-[#C5A059] transition-all duration-200 transform hover:translate-x-2">
                <MessageCircle className="h-4 w-4" />
                Message from the Head of School
              </a>
              <a href="#vision" className="flex items-center gap-3 rounded-2xl px-5 py-3 text-sm text-white hover:bg-white/10 hover:text-[#C5A059] hover:border-l-4 hover:border-[#C5A059] transition-all duration-200 transform hover:translate-x-2">
                <Eye className="h-4 w-4" />
                Vision, Mission and Guiding Principles
              </a>
              <a href="#overview" className="flex items-center gap-3 rounded-2xl px-5 py-3 text-sm text-white hover:bg-white/10 hover:text-[#C5A059] hover:border-l-4 hover:border-[#C5A059] transition-all duration-200 transform hover:translate-x-2">
                <MapPin className="h-4 w-4" />
                Overview
              </a>
              <a href="#board" className="flex items-center gap-3 rounded-2xl px-5 py-3 text-sm text-white hover:bg-white/10 hover:text-[#C5A059] hover:border-l-4 hover:border-[#C5A059] transition-all duration-200 transform hover:translate-x-2">
                <Users className="h-4 w-4" />
                School Board
              </a>
              <a href="#campus" className="flex items-center gap-3 rounded-2xl px-5 py-3 text-sm text-white hover:bg-white/10 hover:text-[#C5A059] hover:border-l-4 hover:border-[#C5A059] transition-all duration-200 transform hover:translate-x-2">
                <Award className="h-4 w-4" />
                Campus
              </a>
            </nav>
            <div className="my-8 border-b border-[#C5A059]/10" />
            <div className="space-y-6">
              <div className="rounded-[2rem] bg-white/10 p-5 border border-white/10 shadow-lg backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.35em] text-[#C5A059] mb-3">Spotlight</p>
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-3xl overflow-hidden border border-white/10">
                    <img
                      src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=400&fit=crop"
                      alt="Featured achievement"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-white">Principal’s Message</p>
                    <p className="text-xs leading-relaxed text-slate-300">
                      Discover our leadership vision and the latest achievement: Best School Award 2026.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-[2rem] bg-white/10 p-5 border border-white/10 shadow-lg backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.35em] text-[#C5A059] mb-3">Admissions Open 2026-27</p>
                <p className="text-sm leading-relaxed text-slate-200 mb-4">
                  Secure your child’s place for the next academic year with early enquiries.
                </p>
                <button className="w-full rounded-full bg-[#C5A059] px-4 py-3 text-sm font-semibold text-[#0D1332] transition hover:bg-[#d4b86d]">
                  Enquire Now
                </button>
              </div>
            </div>
            <div className="my-8 border-b border-[#C5A059]/10" />
            <div className="mt-10 rounded-[2rem] bg-[#0b1440] p-6 border border-white/10">
              <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059] mb-3">Need help?</p>
              <p className="text-sm leading-relaxed text-slate-200">
                Discover how Gokul School can support your child’s future. Contact our admissions team for the next steps.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
