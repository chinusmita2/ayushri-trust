import { Calendar, Camera, ArrowRight, MapPin, Clock } from "lucide-react";

const events = [
  {
    date: { day: "25", month: "Jun" },
    title: "Tree Plantation Drive",
    location: "Pune City Park",
    time: "8:00 AM – 12:00 PM",
    tag: "Environment",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    date: { day: "02", month: "Jul" },
    title: "Free Education Camp",
    location: "Community Hall, Hadapsar",
    time: "10:00 AM – 4:00 PM",
    tag: "Education",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    date: { day: "15", month: "Jul" },
    title: "Health & Hygiene Awareness",
    location: "Yerwada Colony, Pune",
    time: "9:00 AM – 1:00 PM",
    tag: "Awareness",
    tagColor: "bg-orange-100 text-orange-700",
  },
];

const galleryColors = [
  "from-green-300 to-green-500",
  "from-blue-300 to-blue-500",
  "from-yellow-300 to-orange-400",
  "from-pink-300 to-pink-500",
  "from-purple-300 to-purple-500",
  "from-teal-300 to-teal-500",
];

export function EventsGallery() {
  return (
    <section className="py-16 px-4 bg-[#f5fbf7]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Events */}
        <div id="events">
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="text-[#1a5c32]" size={24} />
            <h2 className="text-2xl text-[#1a3a24]" style={{ fontWeight: 700 }}>Upcoming Events</h2>
          </div>
          <div className="space-y-4">
            {events.map((ev) => (
              <div
                key={ev.title}
                className="bg-white rounded-2xl p-5 flex gap-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-[#1a5c32] rounded-xl flex flex-col items-center justify-center text-white">
                  <span className="text-lg leading-none" style={{ fontWeight: 700 }}>{ev.date.day}</span>
                  <span className="text-xs">{ev.date.month}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-[#1a3a24] text-sm" style={{ fontWeight: 600 }}>{ev.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${ev.tagColor}`}>{ev.tag}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><MapPin size={11} />{ev.location}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{ev.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="inline-flex items-center gap-2 mt-5 text-[#1a5c32] text-sm hover:underline">
            View All Events <ArrowRight size={14} />
          </a>
        </div>

        {/* Gallery */}
        <div id="gallery">
          <div className="flex items-center gap-3 mb-6">
            <Camera className="text-[#1a5c32]" size={24} />
            <h2 className="text-2xl text-[#1a3a24]" style={{ fontWeight: 700 }}>Gallery</h2>
          </div>
          <p className="text-gray-500 text-sm mb-5">
            The Ayushri Trust gallery will showcase our activities, educational initiatives, plantation activities, and
            community events. Coming Soon.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {galleryColors.map((grad, i) => (
              <div
                key={i}
                className={`h-28 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center opacity-80`}
              >
                <Camera size={22} className="text-white opacity-70" />
              </div>
            ))}
          </div>
          <a href="#" className="inline-flex items-center gap-2 mt-5 text-[#1a5c32] text-sm hover:underline">
            View Full Gallery <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
