import AboutSubpageLayout from '@/components/about/AboutSubpageLayout';

const campusSpots = [
  { label: 'Science Labs', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000&fit=crop' },
  { label: 'Sports Arena', image: 'https://images.unsplash.com/photo-1505842465776-3d3a24b9967f?q=80&w=1000&fit=crop' },
  { label: 'Creative Studios', image: 'https://images.unsplash.com/photo-1510328261969-79f2ecf6c359?q=80&w=1000&fit=crop' },
  { label: 'Classroom Spaces', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&fit=crop' },
  { label: 'Library & Media', image: 'https://images.unsplash.com/photo-1514894782120-48d94e9f7f8d?q=80&w=1000&fit=crop' },
  { label: 'Outdoor Campus', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1000&fit=crop' },
];

export default function CampusPage() {
  return (
    <AboutSubpageLayout
      active="campus"
      title="Campus"
      subtitle="A visual tour of the facilities and spaces that make Gokul School a premium learning environment."
    >
      <section className="space-y-8">
        <div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-[#101A45]/10 border border-white/80">
          <div className="grid gap-6 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-[#101A45]">A campus built for inspired learning.</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                From cutting-edge laboratories to flexible classrooms and expansive outdoor play areas, our campus offers spaces designed to support academic excellence, creativity, and student wellbeing.
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(16,26,69,0.14)]">
              <img
                src="https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1200&fit=crop"
                alt="Campus building"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {campusSpots.map((spot) => (
            <div key={spot.label} className="group relative overflow-hidden rounded-[2rem] shadow-xl shadow-[#101A45]/10 border border-white/80">
              <img src={spot.image} alt={spot.label} className="w-full h-72 object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101A45]/80 via-transparent to-transparent opacity-90"></div>
              <div className="absolute left-6 bottom-6">
                <span className="inline-flex rounded-full bg-[#C5A059] px-4 py-2 text-sm font-semibold text-white shadow-lg">{spot.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AboutSubpageLayout>
  );
}
