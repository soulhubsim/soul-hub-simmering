import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import FloorPlan from "@/components/landing/FloorPlan";
import Amenities from "@/components/landing/Amenities";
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
        <FloorPlan />
        <Amenities />
        <Pricing />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}