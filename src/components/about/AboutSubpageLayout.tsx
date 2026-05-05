import Link from 'next/link';
import type { ReactNode } from 'react';

const navItems = [
  { id: 'head', label: 'Message from Head', href: '/about/head-of-school' },
  { id: 'vision', label: 'Vision & Mission', href: '/about/vision-mission' },
  { id: 'board', label: 'School Board', href: '/about/school-board' },
  { id: 'campus', label: 'Facilities & Labs', href: '/about/campus' },
];

interface AboutSubpageLayoutProps {
  active: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AboutSubpageLayout({ active, title, subtitle, children }: AboutSubpageLayoutProps) {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-10">
          <main className="space-y-10">
            <div className="lg:hidden">
              <div className="flex gap-3 overflow-x-auto pb-2">
                {navItems.map((item) => {
                  const isActive = item.id === active;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`flex-shrink-0 rounded-3xl border px-5 py-3 text-sm font-semibold transition ${
                        isActive
                          ? 'border-[#C5A059] bg-[#C5A059]/10 text-[#0D1332]'
                          : 'border-white bg-white/90 text-[#0D1332] hover:bg-[#0D1332]/5'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-10 shadow-[0_30px_80px_rgba(13,19,50,0.12)] border border-white/80">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="text-[#C5A059] text-2xl">◆◆</span>
                  <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#0D1332] tracking-tight">{title}</h1>
                </div>
                <p className="max-w-3xl text-[#3B4565] text-base md:text-lg leading-relaxed">{subtitle}</p>
              </div>
            </div>

            {children}

            <div className="pt-4">
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center rounded-full bg-[#0D1332] px-8 py-3 text-base font-semibold text-white shadow-xl shadow-[#0D1332]/20 transition hover:bg-[#14215d]"
              >
                Contact Us
              </Link>
            </div>
          </main>

          <aside className="hidden lg:block rounded-[2rem] bg-[#0D1332] p-8 shadow-[0_30px_80px_rgba(13,19,50,0.18)] text-white lg:sticky lg:top-8">
            <div className="mb-8">
              <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059]">School Navigation</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">Inside Gokul</h2>
            </div>
            <nav className="space-y-3">
              {navItems.map((item) => {
                const isActive = item.id === active;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`block rounded-2xl px-5 py-3 transition ${
                      isActive
                        ? 'bg-[#C5A059]/10 text-[#C5A059] font-semibold'
                        : 'text-white/80 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-10 rounded-3xl bg-[#14215d] p-6 border border-white/10">
              <p className="text-sm uppercase tracking-[0.2em] text-[#C5A059] mb-3">Admissions support</p>
              <p className="text-sm leading-relaxed text-slate-200">
                Ready to learn more? Contact our admissions team to schedule a campus visit and start your child's journey at Gokul School.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
