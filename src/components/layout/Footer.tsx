import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1E2A62] text-white/90 pt-16 pb-8 border-t-[4px] border-[#C5A059]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-[#C5A059]">
                <span className="font-serif text-[#1E2A62] font-bold text-lg">GS</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-white uppercase tracking-wider">
                  Gokul School
                </span>
                <span className="text-[#C5A059] text-xs tracking-widest font-medium uppercase mt-0.5">
                  Kurnool
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/80 mt-6 leading-relaxed border-l-2 border-[#C5A059] pl-4">
              Nurturing minds and shaping futures through academic excellence and holistic development.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A059] hover:text-[#1E2A62] transition-all">
                <FaFacebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A059] hover:text-[#1E2A62] transition-all">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A059] hover:text-[#1E2A62] transition-all">
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-[var(--color-accent)]">Quick Links</h3>
            <ul className="space-y-3">
              {['About Us', 'Academics', 'Admissions', 'Student Life', 'Alumni', 'Careers'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm hover:text-[var(--color-accent)] transition-colors flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--color-accent)] before:opacity-0 hover:before:opacity-100 before:transition-opacity">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-[var(--color-accent)]">Curriculum</h3>
            <ul className="space-y-3">
              {['Pre-Primary', 'Primary School', 'Middle School', 'High School', 'Co-Curriculars', 'Sports'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm hover:text-[var(--color-accent)] transition-colors flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--color-accent)] before:opacity-0 hover:before:opacity-100 before:transition-opacity">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-6 text-[#C5A059] uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4 text-white/90">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">
                  Gokul Educational Campus,<br />
                  NH-44 Bypass Road,<br />
                  Kurnool, Andhra Pradesh 518002
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className="text-sm">+91 80000 00000</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className="text-sm">info@gokulschool.edu.in</span>
              </li>
              <li className="flex items-start gap-3">
                <FaClock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span className="text-sm">
                  <strong>Office Hours:</strong><br />
                  Mon - Fri: 8:00 AM - 4:30 PM<br />
                  Sat: 8:00 AM - 1:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 text-center md:flex md:justify-between items-center md:text-left text-sm text-white/50">
          <p>© {new Date().getFullYear()} Gokul School. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <Link href="#" className="hover:text-[#C5A059] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#C5A059] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
