import { useState } from "react";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Facebook, Twitter, Youtube, Instagram } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-[#1a5c32] text-white py-2 px-4 text-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1"><Mail size={13} /> info@ayushritrust.org</span>
          <span className="flex items-center gap-1"><Phone size={13} /> +91 98765 43210</span>
          <span className="flex items-center gap-1"><MapPin size={13} /> Pune, Maharashtra, India</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="mr-1">Follow Us:</span>
          {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
            <a key={i} href="#" className="hover:text-yellow-300 transition-colors"><Icon size={14} /></a>
          ))}
        </div>
      </div>
    </div>
  );
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Programs", href: "#programs", hasDropdown: true },
  { label: "Our Values", href: "#values" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "Coming Soon", href: "#coming-soon" },
  { label: "Contact Us", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#1a5c32] flex items-center justify-center">
            <span className="text-white font-bold text-lg">AT</span>
          </div>
          <div>
            <div className="text-[#1a5c32] font-bold text-lg leading-tight">AYUSHRI TRUST</div>
            <div className="text-xs text-gray-500 tracking-widest">Educate • Plant • Empower</div>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-2 text-sm text-gray-700 hover:text-[#1a5c32] hover:bg-green-50 rounded-md transition-colors flex items-center gap-1"
            >
              {link.label}
              {link.hasDropdown && <ChevronDown size={13} />}
            </a>
          ))}
          <a
            href="#volunteer"
            className="ml-3 px-4 py-2 bg-[#1a5c32] text-white text-sm rounded-full hover:bg-[#14472a] transition-colors"
          >
            Become a Volunteer
          </a>
        </div>

        <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t bg-white px-4 py-3 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="py-2 text-sm text-gray-700 hover:text-[#1a5c32] border-b border-gray-100"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#volunteer" className="mt-2 px-4 py-2 bg-[#1a5c32] text-white text-sm rounded-full text-center">
            Become a Volunteer
          </a>
        </div>
      )}
    </nav>
  );
}
