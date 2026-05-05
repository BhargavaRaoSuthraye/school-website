import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";

const quickLinks = [
  { label: "Admissions", href: "#" },
  { label: "Academic Calendar", href: "#" },
  { label: "Student Portal", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Campus Tour", href: "#" },
];

const accreditations = ["CBSE", "NEET", "IB", "Cambridge"];
const socials = [
  { label: "Instagram", href: "#", icon: FaInstagram },
  { label: "LinkedIn", href: "#", icon: FaLinkedin },
  { label: "Facebook", href: "#", icon: FaFacebook },
];

export default function Footer() {
  return (
    <footer className="bg-[#0D1332] text-[#E5E5E5] font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C5A059] text-[#0D1332] font-serif font-bold text-xl">
                GS
              </span>
              <div>
                <h2 className="font-serif text-xl font-semibold text-white">Gokul School</h2>
                <p className="text-xs uppercase tracking-widest text-[#C5A059]">Kurnool, Andhra Pradesh</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#E5E5E5]">
              Nurturing brilliance in the heart of Kurnool. Shaping global citizens with values, excellence, and character.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <FiMapPin className="h-5 w-5 text-[#C5A059] shrink-0 mt-0.5" />
                <span className="text-sm">NH-44 Bypass Road, Kurnool, Andhra Pradesh 518002</span>
              </div>
              <div className="flex items-center gap-4">
                <FiPhone className="h-5 w-5 text-[#C5A059] shrink-0" />
                <span className="text-sm">+91 80000 00000</span>
              </div>
              <div className="flex items-center gap-4">
                <FiMail className="h-5 w-5 text-[#C5A059] shrink-0" />
                <a href="mailto:info@gokulschool.edu.in" className="text-sm hover:text-[#C5A059] transition-colors">
                  info@gokulschool.edu.in
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-white mb-8">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#E5E5E5] transition-all duration-300 hover:text-[#C5A059] hover:translate-x-2 inline-flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#C5A059]" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-white mb-8">Our Affiliations</h3>
            <div className="space-y-4">
              {accreditations.map((item) => (
                <div
                  key={item}
                  className="relative flex items-center justify-center h-14 rounded-lg border border-white/10 bg-white/5 text-xs uppercase tracking-widest text-[#E5E5E5] transition-all duration-300 cursor-default group hover:border-[#C5A059]/30 hover:bg-[#C5A059]/5"
                >
                  <span className="group-hover:text-[#C5A059]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-[#C5A059] pt-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="text-sm text-[#E5E5E5]/70">© 2026 Gokul School. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              {socials.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059] transition-all hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#0D1332]"
                    aria-label={item.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

