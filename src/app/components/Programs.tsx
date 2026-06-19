import { GraduationCap, Leaf, Megaphone, Users, ArrowRight } from "lucide-react";

const programs = [
  {
    icon: GraduationCap,
    color: "bg-blue-500",
    title: "Education for Poor & Needy Children",
    desc: "Providing access to quality educational resources, academic guidance, and learning materials to help underprivileged children achieve their potential.",
  },
  {
    icon: Leaf,
    color: "bg-green-500",
    title: "Tree Plantation",
    desc: "Organizing plantation drives to promote environmental conservation for a healthier and greener tomorrow.",
  },
  {
    icon: Megaphone,
    color: "bg-orange-500",
    title: "Awareness Programs",
    desc: "Delivering awareness campaigns covering environmental protection, hygiene, and social responsibility to communities.",
  },
  {
    icon: Users,
    color: "bg-purple-500",
    title: "Community Development",
    desc: "Working with volunteers and communities to create sustainable social impact and support those in need.",
  },
];

export function Programs() {
  return (
    <section id="programs" className="py-16 px-4 bg-[#f5fbf7]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-[#1a3a24] mb-3" style={{ fontWeight: 700 }}>Our Programs</h2>
          <div className="w-16 h-1 bg-[#1a5c32] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((prog) => (
            <div
              key={prog.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className={`${prog.color} h-2`} />
              <div className="p-6">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${prog.color} bg-opacity-15 mb-4`}>
                  <prog.icon size={22} className="text-white" style={{ filter: "brightness(0.3) saturate(2)" }} />
                </div>
                <h3 className="text-[#1a3a24] mb-2 text-base" style={{ fontWeight: 600 }}>{prog.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{prog.desc}</p>
                <a href="#" className="inline-flex items-center gap-1 text-[#1a5c32] text-sm hover:gap-2 transition-all">
                  Learn More <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
