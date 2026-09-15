import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import ForWhom from "@/components/landing/ForWhom";
import FloorPlan from "@/components/landing/FloorPlan";
import Amenities from "@/components/landing/Amenities";
import Community from "@/components/landing/Community";
import Pricing from "@/components/landing/Pricing";
import Location from "@/components/landing/Location";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ForWhom />
        <FloorPlan />
        <Amenities />
        <Community />
        <Pricing />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}