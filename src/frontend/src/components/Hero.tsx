import { useEffect, useRef } from "react";

const PARTICLE_COUNT = 35;

function Particles() {
  const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 8,
    dur: 5 + Math.random() * 6,
    color:
      i % 3 === 0
        ? "oklch(0.82 0.15 197 / 0.5)"
        : i % 3 === 1
          ? "oklch(0.65 0.27 305 / 0.4)"
          : "oklch(0.60 0.22 259 / 0.5)",
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            animation: `particle-float ${p.dur}s ease-in-out ${p.delay}s infinite`,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}

function MockupCards() {
  return (
    <div className="relative w-full h-80 md:h-96 flex items-center justify-center">
      {/* Laptop mockup */}
      <div
        className="absolute glass rounded-2xl overflow-hidden animate-float"
        style={{
          width: 280,
          height: 175,
          top: 20,
          right: 20,
          border: "1px solid oklch(0.82 0.15 197 / 0.3)",
          boxShadow:
            "0 0 40px oklch(0.60 0.22 259 / 0.25), 0 20px 60px rgba(0,0,0,0.4)",
        }}
      >
        {/* Browser bar */}
        <div
          className="flex items-center gap-1.5 px-3 py-2"
          style={{ background: "rgba(5,11,22,0.7)" }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: "oklch(0.65 0.25 0)" }}
          />
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: "oklch(0.80 0.18 80)" }}
          />
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: "oklch(0.72 0.20 145)" }}
          />
          <div
            className="flex-1 mx-2 h-3 rounded"
            style={{ background: "rgba(234,241,255,0.08)" }}
          />
        </div>
        {/* Fake content */}
        <div className="p-3 space-y-2">
          <div
            className="h-6 rounded"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.60 0.22 259 / 0.7), oklch(0.82 0.15 197 / 0.7))",
              width: "60%",
            }}
          />
          <div
            className="h-2 rounded"
            style={{ background: "rgba(234,241,255,0.1)", width: "90%" }}
          />
          <div
            className="h-2 rounded"
            style={{ background: "rgba(234,241,255,0.07)", width: "70%" }}
          />
          <div className="flex gap-2 mt-3">
            <div
              className="h-7 rounded-lg flex-1"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.60 0.22 259), oklch(0.82 0.15 197))",
                opacity: 0.8,
              }}
            />
            <div
              className="h-7 rounded-lg w-16"
              style={{ background: "rgba(234,241,255,0.08)" }}
            />
          </div>
          <div className="flex gap-1.5 mt-1">
            <div
              className="h-12 rounded flex-1"
              style={{ background: "oklch(0.65 0.27 305 / 0.2)" }}
            />
            <div
              className="h-12 rounded flex-1"
              style={{ background: "oklch(0.60 0.22 259 / 0.2)" }}
            />
            <div
              className="h-12 rounded flex-1"
              style={{ background: "oklch(0.82 0.15 197 / 0.2)" }}
            />
          </div>
        </div>
      </div>

      {/* Mobile mockup */}
      <div
        className="absolute glass rounded-2xl overflow-hidden animate-float2"
        style={{
          width: 100,
          height: 185,
          bottom: 10,
          right: 20,
          border: "1px solid oklch(0.65 0.27 305 / 0.4)",
          boxShadow:
            "0 0 30px oklch(0.65 0.27 305 / 0.25), 0 20px 40px rgba(0,0,0,0.4)",
        }}
      >
        {/* Status bar */}
        <div
          className="h-4 flex items-center justify-between px-3"
          style={{ background: "rgba(5,11,22,0.8)" }}
        >
          <div
            className="h-1.5 w-4 rounded"
            style={{ background: "rgba(234,241,255,0.2)" }}
          />
          <div
            className="h-1.5 w-2 rounded"
            style={{ background: "oklch(0.72 0.20 145 / 0.7)" }}
          />
        </div>
        {/* Content */}
        <div className="p-2 space-y-1.5">
          <div
            className="h-16 rounded-lg"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.65 0.27 305 / 0.5), oklch(0.60 0.22 259 / 0.5))",
            }}
          />
          <div
            className="h-2 rounded"
            style={{ background: "rgba(234,241,255,0.1)", width: "80%" }}
          />
          <div
            className="h-2 rounded"
            style={{ background: "rgba(234,241,255,0.07)", width: "60%" }}
          />
          <div
            className="h-2 rounded"
            style={{ background: "rgba(234,241,255,0.05)", width: "70%" }}
          />
          <div
            className="h-6 rounded-lg mt-2"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.60 0.22 259), oklch(0.82 0.15 197))",
              opacity: 0.8,
            }}
          />
        </div>
      </div>

      {/* Second laptop smaller */}
      <div
        className="absolute glass rounded-xl overflow-hidden animate-float"
        style={{
          width: 170,
          height: 110,
          top: 60,
          left: 0,
          animationDelay: "2s",
          border: "1px solid oklch(0.82 0.15 197 / 0.2)",
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
        }}
      >
        <div
          className="flex items-center gap-1 px-2 py-1.5"
          style={{ background: "rgba(5,11,22,0.7)" }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "oklch(0.65 0.25 0 / 0.7)" }}
          />
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "oklch(0.80 0.18 80 / 0.7)" }}
          />
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "oklch(0.72 0.20 145 / 0.7)" }}
          />
        </div>
        <div className="p-2 space-y-1.5">
          <div
            className="h-4 rounded"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.82 0.15 197 / 0.6), oklch(0.65 0.27 305 / 0.6))",
              width: "55%",
            }}
          />
          <div
            className="h-1.5 rounded"
            style={{ background: "rgba(234,241,255,0.08)", width: "85%" }}
          />
          <div
            className="h-1.5 rounded"
            style={{ background: "rgba(234,241,255,0.06)", width: "65%" }}
          />
          <div className="flex gap-1.5 mt-2">
            <div
              className="h-8 rounded flex-1"
              style={{ background: "oklch(0.60 0.22 259 / 0.25)" }}
            />
            <div
              className="h-8 rounded flex-1"
              style={{ background: "oklch(0.82 0.15 197 / 0.2)" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: "80px" }}
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.085 0.03 250) 0%, oklch(0.12 0.06 260) 50%, oklch(0.085 0.03 250) 100%)",
          backgroundSize: "200% 200%",
          animation: "gradient-shift 12s ease infinite",
        }}
      />

      {/* Radial glow orbs */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.60 0.22 259 / 0.08) 0%, transparent 70%)",
          top: -100,
          right: -100,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.65 0.27 305 / 0.06) 0%, transparent 70%)",
          bottom: -50,
          left: -50,
        }}
      />

      <Particles />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh] py-16">
          {/* Left: Text */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full text-sm font-semibold animate-badge-pulse"
              style={{
                background: "oklch(0.75 0.22 30 / 0.15)",
                border: "1px solid oklch(0.75 0.22 30 / 0.4)",
                color: "oklch(0.85 0.18 50)",
              }}
            >
              🔥 LIMITED OFFER
            </div>

            {/* Headline */}
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white opacity-0 animate-fade-slide-up"
              style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
            >
              Get Your Business Online Starting at Just{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.82 0.15 197), oklch(0.60 0.22 259))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ₹500!
              </span>
            </h1>

            {/* Subheading */}
            <p
              className="text-lg leading-relaxed opacity-0 animate-fade-slide-up"
              style={{
                color: "oklch(0.68 0.04 245)",
                animationDelay: "0.3s",
                animationFillMode: "forwards",
              }}
            >
              Affordable websites for shops, startups, and small businesses.
              Professional design, fast delivery, and unbeatable prices.
            </p>

            {/* CTA buttons */}
            <div
              className="flex flex-wrap gap-4 opacity-0 animate-fade-slide-up"
              style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
            >
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-white btn-glow-blue"
                data-ocid="hero.primary_button"
              >
                Get My Website Now →
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-medium glass transition-all duration-300 hover:scale-105"
                style={{ color: "oklch(0.94 0.02 245)" }}
                data-ocid="hero.secondary_button"
              >
                View Portfolio
              </a>
            </div>

            {/* Trust row */}
            <div
              className="flex flex-wrap items-center gap-6 opacity-0 animate-fade-slide-up"
              style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}
            >
              {["✅ 24hr Delivery", "✅ Mobile Ready", "✅ 50+ Projects"].map(
                (t) => (
                  <span
                    key={t}
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.68 0.04 245)" }}
                  >
                    {t}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Right: Mockup cards */}
          <div
            className="hidden lg:flex justify-center items-center opacity-0 animate-fade-slide-up"
            style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
          >
            <MockupCards />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50"
        style={{ animation: "bounce-cta 2s ease-in-out infinite" }}
      >
        <div
          className="w-px h-8"
          style={{
            background:
              "linear-gradient(to bottom, transparent, oklch(0.82 0.15 197))",
          }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "oklch(0.82 0.15 197)" }}
        />
      </div>
    </section>
  );
}
