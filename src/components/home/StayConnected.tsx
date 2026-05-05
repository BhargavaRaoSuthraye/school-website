import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const socialLinks = [
  {
    href: "https://instagram.com/gokulschool",
    label: "Instagram",
    icon: FaInstagram,
  },
  {
    href: "https://linkedin.com/company/gokulschool",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    href: "https://facebook.com/gokulschool",
    label: "Facebook",
    icon: FaFacebook,
  },
];

export default function StayConnected() {
  return (
    <section className="my-10">
      <div className="max-w-6xl mx-auto overflow-hidden rounded-3xl bg-[#1E2A62] text-white shadow-2xl">
        <div className="px-6 sm:px-10 lg:px-12 py-14">
          <div className="text-center">
            <p className="text-[#C5A059] text-sm uppercase tracking-[0.45em] mb-3">◆◆</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#C5A059]">Stay Connected</h2>
            <p className="text-[#C5A059] text-sm uppercase tracking-[0.45em] mt-3">◆◆</p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[32px]">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1600&h=400&fit=crop"
              alt="Gokul School campus"
              className="w-full h-[320px] sm:h-[380px] object-cover"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-[#162155] p-10 flex items-center justify-center transition-all hover:bg-[#1E2A62] hover:shadow-lg"
                  aria-label={`Visit Gokul School on ${item.label}`}
                >
                  <Icon className="w-16 h-16 text-white transition-colors group-hover:text-[#F7C15C]" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
