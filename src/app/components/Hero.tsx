import { BookOpen, Leaf } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-[#f0faf4] to-[#e8f5ec] py-16 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-green-100 text-[#1a5c32] text-sm px-3 py-1 rounded-full mb-5">
            <Leaf size={14} />
            Non-Profit Organization
          </div>
          <h1 className="text-4xl lg:text-5xl text-[#1a3a24] leading-tight mb-6" style={{ fontWeight: 700 }}>
            Educating Poor &amp; Needy Children, Planting Trees, Building a{" "}
            <span className="text-[#1a5c32]">Better Tomorrow</span>
          </h1>
          <p className="text-gray-600 text-base leading-relaxed mb-8">
            Ayushri Trust is committed to providing educational support to poor and needy children, promoting tree
            plantation, and creating awareness for a sustainable and responsible society.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#volunteer"
              className="flex items-center gap-2 px-6 py-3 bg-[#1a5c32] text-white rounded-full hover:bg-[#14472a] transition-colors"
            >
              <BookOpen size={16} />
              Become a Volunteer
            </a>
            <a
              href="#programs"
              className="flex items-center gap-2 px-6 py-3 border-2 border-[#1a5c32] text-[#1a5c32] rounded-full hover:bg-green-50 transition-colors"
            >
              <Leaf size={16} />
              Explore Our Programs
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}

function HeroIllustration() {
  return (
    <svg viewBox="0 0 500 400" className="w-full max-w-lg" xmlns="http://www.w3.org/2000/svg">
      {/* Sky background */}
      <ellipse cx="250" cy="400" rx="280" ry="80" fill="#c8e6c9" opacity="0.4" />

      {/* Ground */}
      <ellipse cx="250" cy="370" rx="240" ry="40" fill="#a5d6a7" opacity="0.5" />

      {/* Large tree */}
      <rect x="370" y="200" width="18" height="130" fill="#5d4037" rx="4" />
      <ellipse cx="379" cy="170" rx="65" ry="80" fill="#2e7d32" />
      <ellipse cx="340" cy="200" rx="45" ry="55" fill="#388e3c" />
      <ellipse cx="415" cy="205" rx="45" ry="55" fill="#43a047" />
      <ellipse cx="379" cy="145" rx="50" ry="60" fill="#1b5e20" />

      {/* Small tree left */}
      <rect x="60" y="260" width="12" height="80" fill="#5d4037" rx="3" />
      <ellipse cx="66" cy="235" rx="40" ry="50" fill="#388e3c" />
      <ellipse cx="66" cy="215" rx="32" ry="40" fill="#2e7d32" />

      {/* Birds */}
      <path d="M80 80 Q90 72 100 80" stroke="#1a5c32" strokeWidth="2" fill="none" />
      <path d="M110 60 Q120 52 130 60" stroke="#1a5c32" strokeWidth="2" fill="none" />
      <path d="M155 90 Q165 82 175 90" stroke="#1a5c32" strokeWidth="2" fill="none" />

      {/* Child reading - left */}
      <circle cx="140" cy="295" r="18" fill="#ffcc80" />
      <rect x="125" y="312" width="30" height="45" fill="#42a5f5" rx="5" />
      {/* book */}
      <rect x="110" y="330" width="50" height="30" fill="#ef5350" rx="3" />
      <line x1="135" y1="330" x2="135" y2="360" stroke="#b71c1c" strokeWidth="1" />
      {/* hair */}
      <path d="M122 295 Q140 278 158 295" fill="#4e342e" />
      {/* arms */}
      <line x1="125" y1="325" x2="108" y2="340" stroke="#ffcc80" strokeWidth="6" strokeLinecap="round" />
      <line x1="155" y1="325" x2="165" y2="340" stroke="#ffcc80" strokeWidth="6" strokeLinecap="round" />

      {/* Child planting - center */}
      <circle cx="255" cy="280" r="18" fill="#ffb74d" />
      <rect x="240" y="297" width="30" height="50" fill="#81c784" rx="5" />
      {/* plant */}
      <rect x="248" y="330" width="6" height="25" fill="#5d4037" rx="2" />
      <ellipse cx="251" cy="322" rx="14" ry="12" fill="#66bb6a" />
      {/* hair */}
      <path d="M237 280 Q255 263 273 280" fill="#1a237e" />
      {/* arms reaching down */}
      <line x1="240" y1="310" x2="245" y2="335" stroke="#ffb74d" strokeWidth="6" strokeLinecap="round" />
      <line x1="270" y1="310" x2="258" y2="335" stroke="#ffb74d" strokeWidth="6" strokeLinecap="round" />

      {/* Child girl - right */}
      <circle cx="330" cy="285" r="18" fill="#ffcc80" />
      <rect x="315" y="302" width="30" height="50" fill="#f48fb1" rx="5" />
      {/* megaphone */}
      <path d="M348 310 L370 295 L370 330 L348 318 Z" fill="#ff7043" />
      <rect x="338" y="312" width="12" height="8" fill="#ff8a65" />
      {/* hair with bun */}
      <path d="M312 285 Q330 268 348 285" fill="#4e342e" />
      <circle cx="330" cy="267" r="10" fill="#4e342e" />
      {/* arms */}
      <line x1="315" y1="315" x2="346" y2="312" stroke="#ffcc80" strokeWidth="6" strokeLinecap="round" />

      {/* Decorative dots/leaves */}
      <circle cx="200" cy="130" r="6" fill="#a5d6a7" opacity="0.8" />
      <circle cx="300" cy="110" r="4" fill="#c8e6c9" />
      <circle cx="450" cy="150" r="5" fill="#a5d6a7" opacity="0.7" />

      {/* Sun rays */}
      <circle cx="430" cy="60" r="30" fill="#fff9c4" opacity="0.8" />
      <circle cx="430" cy="60" r="22" fill="#fff176" />
      {[0,45,90,135,180,225,270,315].map((deg, i) => (
        <line
          key={i}
          x1={430 + 25 * Math.cos((deg * Math.PI) / 180)}
          y1={60 + 25 * Math.sin((deg * Math.PI) / 180)}
          x2={430 + 40 * Math.cos((deg * Math.PI) / 180)}
          y2={60 + 40 * Math.sin((deg * Math.PI) / 180)}
          stroke="#fbc02d"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
