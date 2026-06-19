import { BookOpen, Leaf, Megaphone, Heart } from "lucide-react";

const journeyItems = [
  {
    icon: BookOpen,
    color: "bg-blue-100 text-blue-600",
    title: "Every Child Deserves Education",
    desc: "Providing poor and needy children educational guidance, learning opportunities, and helping them build a brighter future.",
  },
  {
    icon: Leaf,
    color: "bg-green-100 text-green-600",
    title: "Every Tree Matters",
    desc: "Encouraging tree plantation and environmental conservation for a greener future.",
  },
  {
    icon: Megaphone,
    color: "bg-yellow-100 text-yellow-600",
    title: "Every Voice Creates Awareness",
    desc: "Organizing awareness programs on education, environmental protection, hygiene, and social responsibility.",
  },
  {
    icon: Heart,
    color: "bg-pink-100 text-pink-600",
    title: "Every Volunteer Makes a Difference",
    desc: "Creating opportunities for individuals to contribute their time and skills to community development.",
  },
];

export function Journey() {
  return (
    <section id="values" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Leaf className="text-[#1a5c32]" size={22} />
            <h2 className="text-3xl text-[#1a3a24]" style={{ fontWeight: 700 }}>Our Journey Begins Here</h2>
            <Leaf className="text-[#1a5c32]" size={22} />
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ayushri Trust has embarked on a mission to educate poor and needy children, promote environmental
            conservation through tree plantation, and launch awareness programs that inspire positive change. We invite
            every individual to become part of this journey and help us create a lasting impact.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeyItems.map((item) => (
            <div
              key={item.title}
              className="bg-[#f8fdf9] rounded-2xl p-6 text-center hover:shadow-lg transition-shadow border border-green-100"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full ${item.color} mb-4`}>
                <item.icon size={26} />
              </div>
              <h3 className="text-[#1a3a24] mb-2" style={{ fontWeight: 600 }}>{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
