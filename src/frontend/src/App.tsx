import { useEffect, useState } from "react";
import CTASection from "./components/CTASection";
import CursorGlow from "./components/CursorGlow";
import Features from "./components/Features";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Portfolio from "./components/Portfolio";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(180deg, #050B16 0%, #071A2D 100%)",
      }}
    >
      <CursorGlow />
      {loading && <LoadingScreen />}
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Portfolio />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
