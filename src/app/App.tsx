import { TopBar, Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Programs } from "./components/Programs";
import { About } from "./components/About";
import { EventsGallery } from "./components/EventsGallery";
import { VolunteerCTA } from "./components/VolunteerCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* MARKER-MAKE-KIT-INVOKED */}
      {/* MARKER-MAKE-KIT-DISCOVERY-READ */}
      <TopBar />
      <Navbar />
      <Hero />
      <Journey />
      <Programs />
      <About />
      <EventsGallery />
      <VolunteerCTA />
      <Footer />
    </div>
  );
}
