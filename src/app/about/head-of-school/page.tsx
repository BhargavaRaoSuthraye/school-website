import AboutSubpageLayout from '@/components/about/AboutSubpageLayout';

export default function HeadOfSchoolPage() {
  return (
    <AboutSubpageLayout
      active="head"
      title="Message from the Head of School"
      subtitle="A warm welcome from our school leader, inviting families to be part of an inspiring learning community."
    >
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-start">
        <div className="space-y-8">
          <div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-[#101A45]/10 border border-white/80">
            <div className="flex flex-col gap-6">
              <div className="rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(16,26,69,0.12)]">
                <img
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&fit=crop"
                  alt="Head of School"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-[#C5A059]">A message from our leader</p>
                <h2 className="text-3xl font-serif font-bold text-[#101A45]">Leading with heart, purpose, and excellence.</h2>
                <p className="text-gray-600 leading-relaxed">
                  At Gokul School, we nurture each child as an individual with unique talents, values, and ambitions. Our mission is to create a safe, supportive environments where intellectual curiosity thrives and every student feels empowered to become a confident global citizen.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] bg-[#ffffff] p-6 shadow-xl shadow-[#101A45]/10 border border-white/80">
              <h3 className="text-xl font-semibold text-[#101A45] mb-3">Inspiring learning</h3>
              <p className="text-gray-600 leading-relaxed">
                Our programs focus on deep conceptual understanding, creative thinking, and real-world problem solving that prepares students for a rapidly changing world.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[#ffffff] p-6 shadow-xl shadow-[#101A45]/10 border border-white/80">
              <h3 className="text-xl font-semibold text-[#101A45] mb-3">Community-first values</h3>
              <p className="text-gray-600 leading-relaxed">
                We believe strong partnerships with families help every student thrive. We celebrate diversity, kindness, and a shared responsibility for each child’s growth.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] bg-[#ffffff] p-8 shadow-xl shadow-[#101A45]/10 border border-white/80">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="h-40 w-40 rounded-full overflow-hidden border-4 border-[#C5A059] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1544717305-996b815c338c?q=80&w=800&fit=crop"
                alt="Head of School portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-2xl font-serif font-bold text-[#101A45]">Ms. Kavya Reddy</p>
              <p className="text-sm uppercase tracking-[0.2em] text-[#C5A059] mt-2">Head of School</p>
            </div>
            <blockquote className="rounded-3xl bg-[#F7F5F0] p-6 text-gray-700 leading-relaxed shadow-inner">
              “Every child deserves a place where curiosity is celebrated, resilience is built, and success is defined by growth.”
            </blockquote>
          </div>
        </div>
      </section>
    </AboutSubpageLayout>
  );
}
