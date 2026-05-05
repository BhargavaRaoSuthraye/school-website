import AboutSubpageLayout from '@/components/about/AboutSubpageLayout';

const visionHighlights = [
  {
    title: 'Global thinkers',
    description: 'Our students learn to approach every challenge with empathy and curiosity.',
  },
  {
    title: 'Creative problem-solving',
    description: 'We combine critical thinking with hands-on experiences to inspire innovation.',
  },
  {
    title: 'Character-led excellence',
    description: 'Our mission builds confident, compassionate learners who act with integrity.',
  },
];

export default function VisionMissionPage() {
  return (
    <AboutSubpageLayout
      active="vision"
      title="Vision & Mission"
      subtitle="A premium presentation of Gokul School’s guiding purpose and the values that shape every classroom."
    >
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
        <div className="space-y-8">
          <div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-[#101A45]/10 border border-white/80 overflow-hidden">
            <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
              <div className="rounded-[2rem] overflow-hidden shadow-[0_25px_70px_rgba(16,26,69,0.14)]">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&fit=crop"
                  alt="School community learning"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-3xl font-serif font-bold text-[#101A45]">Our Vision</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">
                    To empower thoughtful, confident learners who thrive in a global society by offering a balanced experience of academic rigor, character development, and creative exploration.
                  </p>
                </div>
                <div>
                  <h3 className="text-3xl font-serif font-bold text-[#101A45]">Our Mission</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">
                    To create a joyful school experience where every student is supported to discover their potential and contribute meaningfully to their community.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {visionHighlights.map((item) => (
              <div key={item.title} className="rounded-[2rem] bg-white p-8 shadow-xl shadow-[#101A45]/10 border border-white/80">
                <h4 className="text-xl font-semibold text-[#101A45] mb-3">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-[#101A45]/10 border border-white/80">
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(16,26,69,0.14)]">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&fit=crop"
                alt="Students collaborating"
                className="w-full h-96 object-cover"
              />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#101A45]">A learning culture that feels aspirational.</h3>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Every classroom at Gokul School is designed to inspire curiosity, with flexible learning spaces, collaborative inquiry, and a strong commitment to wellbeing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </AboutSubpageLayout>
  );
}
