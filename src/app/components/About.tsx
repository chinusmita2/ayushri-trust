import { Globe, Eye, Heart, Star, Shield, Users } from "lucide-react";

const coreValues = [
  { icon: Heart, label: "Compassion" },
  { icon: Globe, label: "Education" },
  { icon: Star, label: "Sustainability" },
  { icon: Shield, label: "Integrity" },
  { icon: Users, label: "Community Service" },
];

export function About() {
  return (
    <section id="about" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* About */}
        <div>
          <h2 className="text-2xl text-[#1a3a24] mb-4" style={{ fontWeight: 700 }}>About Ayushri Trust</h2>
          <div className="w-10 h-1 bg-[#1a5c32] rounded-full mb-5" />
          <div className="w-20 h-20 rounded-full bg-[#e8f5e9] flex items-center justify-center mb-5">
            <Globe size={36} className="text-[#1a5c32]" />
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Ayushri Trust is a non-profit organization dedicated to creating positive change by empowering poor and needy
            children through education, promoting environmental sustainability via tree plantations, and organizing
            awareness programs that inspire communities.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            Our dedicated team of volunteers and community partners work tirelessly to ensure every child has access to
            education and every individual can contribute to a sustainable future.
          </p>
          <a
            href="#about"
            className="inline-flex items-center px-5 py-2 border-2 border-[#1a5c32] text-[#1a5c32] rounded-full hover:bg-green-50 transition-colors text-sm"
          >
            Read More About Us
          </a>
        </div>

        {/* Vision */}
        <div>
          <h2 className="text-2xl text-[#1a3a24] mb-4" style={{ fontWeight: 700 }}>Our Vision</h2>
          <div className="w-10 h-1 bg-[#1a5c32] rounded-full mb-5" />
          <div className="rounded-2xl overflow-hidden mb-5 h-44 bg-gradient-to-br from-[#c8e6c9] to-[#81c784] flex items-center justify-center">
            <VisionIllustration />
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            To build an environmentally conscious, educated, and compassionate society where every child — regardless of
            background — thrives, and every community actively contributes to a sustainable future.
          </p>
        </div>

        {/* Core Values */}
        <div>
          <h2 className="text-2xl text-[#1a3a24] mb-4" style={{ fontWeight: 700 }}>Our Core Values</h2>
          <div className="w-10 h-1 bg-[#1a5c32] rounded-full mb-5" />
          <div className="space-y-3">
            {coreValues.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 p-3 bg-[#f5fbf7] rounded-xl border border-green-100">
                <div className="w-9 h-9 rounded-full bg-[#1a5c32] flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-white" />
                </div>
                <span className="text-[#1a3a24] text-sm" style={{ fontWeight: 500 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function VisionIllustration() {
  return (
    <svg viewBox="0 0 200 150" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect x="70" y="90" width="10" height="50" fill="#5d4037" rx="3" />
      <ellipse cx="75" cy="70" rx="35" ry="42" fill="#2e7d32" />
      <ellipse cx="75" cy="55" rx="26" ry="30" fill="#1b5e20" />
      <rect x="125" y="100" width="7" height="40" fill="#5d4037" rx="2" />
      <ellipse cx="128" cy="85" rx="24" ry="30" fill="#388e3c" />
      <ellipse cx="128" cy="73" rx="18" ry="22" fill="#2e7d32" />
      <ellipse cx="100" cy="140" rx="90" ry="15" fill="#a5d6a7" opacity="0.5" />
      <circle cx="30" cy="30" r="18" fill="#fff9c4" opacity="0.9" />
      {[0,60,120,180,240,300].map((deg, i) => (
        <line
          key={i}
          x1={30 + 21 * Math.cos((deg * Math.PI) / 180)}
          y1={30 + 21 * Math.sin((deg * Math.PI) / 180)}
          x2={30 + 29 * Math.cos((deg * Math.PI) / 180)}
          y2={30 + 29 * Math.sin((deg * Math.PI) / 180)}
          stroke="#fbc02d"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
      <circle cx="155" cy="45" r="8" fill="#fff9c4" opacity="0.7" />
      <circle cx="170" cy="25" r="5" fill="#fff9c4" opacity="0.5" />
    </svg>
  );
}
