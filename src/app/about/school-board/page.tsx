import AboutSubpageLayout from '@/components/about/AboutSubpageLayout';

const boardMembers = [
  { name: 'Dr. Anjali Sharma', role: 'Chairperson', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&fit=crop' },
  { name: 'Mr. Rajiv Menon', role: 'Board Director', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&fit=crop' },
  { name: 'Ms. Priya Kulkarni', role: 'Academic Advisor', photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&fit=crop' },
  { name: 'Mr. Sameer Rao', role: 'Finance Trustee', photo: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=800&fit=crop' },
  { name: 'Ms. Deepa Iyer', role: 'Parent Representative', photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&fit=crop' },
  { name: 'Mr. Arjun Desai', role: 'Community Liaison', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&fit=crop' },
];

export default function SchoolBoardPage() {
  return (
    <AboutSubpageLayout
      active="board"
      title="School Board"
      subtitle="A distinguished leadership team committed to the long-term success and wellbeing of every student."
    >
      <section className="space-y-8">
        <div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-[#101A45]/10 border border-white/80">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-serif font-bold text-[#101A45]">A trusted leadership collective.</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Our school board brings together experienced educators, community leaders, and parent advocates to ensure Gokul School continues to deliver outstanding opportunities for students and families.
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(16,26,69,0.14)]">
              <img
                src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1200&fit=crop"
                alt="Board meeting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {boardMembers.map((member) => (
            <div key={member.name} className="rounded-[2rem] bg-white p-8 text-center shadow-xl shadow-[#101A45]/10 border border-white/80">
              <div className="mx-auto mb-6 h-32 w-32 overflow-hidden rounded-full border-4 border-[#C5A059] shadow-xl">
                <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-semibold text-[#101A45]">{member.name}</h3>
              <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-[#C5A059]">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </AboutSubpageLayout>
  );
}
