import { Users, ArrowRight } from "lucide-react";

export function VolunteerCTA() {
  return (
    <section id="volunteer" className="bg-[#1a5c32] py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="text-white max-w-xl">
          <div className="flex items-center gap-3 mb-4">
            <Users size={28} />
            <h2 className="text-3xl" style={{ fontWeight: 700 }}>Become a Volunteer</h2>
          </div>
          <p className="text-green-100 text-base leading-relaxed">
            Join Ayushri Trust and help us make a positive impact. As a volunteer, you'll contribute to educating
            children, planting trees, and spreading awareness for a sustainable, compassionate community.
          </p>
        </div>
        <div className="flex-shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1a5c32] rounded-full hover:bg-green-50 transition-colors text-base"
            style={{ fontWeight: 600 }}
          >
            Join as a Volunteer <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
