import { MapPin, Phone, Mail, Facebook, Twitter, Youtube, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0f3a20] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <span className="text-[#1a5c32] font-bold text-sm">AT</span>
            </div>
            <div>
              <div className="text-white font-bold">AYUSHRI TRUST</div>
              <div className="text-xs text-green-300 tracking-widest">Educate • Plant • Empower</div>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            A non-profit organization committed to educating children, planting trees, and creating awareness for a
            sustainable society.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white mb-4" style={{ fontWeight: 600 }}>Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["Home", "About Us", "Programs", "Our Values", "Gallery", "Events", "Contact Us"].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-white transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="text-white mb-4" style={{ fontWeight: 600 }}>Our Programs</h4>
          <ul className="space-y-2 text-sm">
            {[
              "Education for Children",
              "Tree Plantation",
              "Awareness Programs",
              "Community Development",
              "Volunteer Programs",
            ].map((p) => (
              <li key={p}>
                <a href="#" className="hover:text-white transition-colors">{p}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div id="contact">
          <h4 className="text-white mb-4" style={{ fontWeight: 600 }}>Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="text-green-400 mt-0.5 flex-shrink-0" />
              <span>Pune, Maharashtra, India — 411001</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-green-400 flex-shrink-0" />
              <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-green-400 flex-shrink-0" />
              <a href="mailto:info@ayushritrust.org" className="hover:text-white transition-colors">info@ayushritrust.org</a>
            </li>
          </ul>
          <div className="mt-5">
            <p className="text-xs mb-3 text-gray-400">Follow Us</p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 bg-[#1a5c32] rounded-full flex items-center justify-center hover:bg-[#2e7d32] transition-colors"
                >
                  <Icon size={14} className="text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-green-900 px-4 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <span>© 2024 Ayushri Trust. All Rights Reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
