import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: "🚀",
    title: "Fast Delivery",
    desc: "Your website ready in 24-48 hours. We move fast so you can too.",
    color: "oklch(0.82 0.15 197)",
    glow: "oklch(0.82 0.15 197 / 0.2)",
  },
  {
    icon: "📱",
    title: "Mobile Responsive",
    desc: "Looks perfect on all devices — phones, tablets, and desktops.",
    color: "oklch(0.65 0.27 305)",
    glow: "oklch(0.65 0.27 305 / 0.2)",
  },
  {
    icon: "🔍",
    title: "SEO Friendly",
    desc: "Rank higher on Google and get more customers finding you online.",
    color: "oklch(0.60 0.22 259)",
    glow: "oklch(0.60 0.22 259 / 0.2)",
  },
  {
    icon: "💻",
    title: "Custom Design",
    desc: "Unique design tailored to your brand — no generic templates.",
    color: "oklch(0.65 0.25 0)",
    glow: "oklch(0.65 0.25 0 / 0.2)",
  },
  {
    icon: "₹",
    title: "Affordable Pricing",
    desc: "Best quality at the lowest prices. Starting at just ₹500.",
    color: "oklch(0.72 0.20 145)",
    glow: "oklch(0.72 0.20 145 / 0.2)",
  },
];

function FeatureCard({
  feature,
  index,
}: { feature: (typeof features)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="glass rounded-2xl p-6 flex flex-col gap-4 cursor-default group"
      style={{
        border: `1px solid ${feature.color.replace(")", " / 0.15)")}`,
        opacity: visible ? 1 : 0,
        transform: visible
          ? "scale(1) translateY(0)"
          : "scale(0.85) translateY(20px)",
        transition: `opacity 0.5s ease ${index * 0.12}s, transform 0.5s ease ${index * 0.12}s`,
      }}
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
        style={{
          background: feature.glow,
          border: `1px solid ${feature.color.replace(")", " / 0.3)")}`,
          transition: "all 0.3s ease",
          boxShadow: `0 0 0 0 ${feature.glow}`,
        }}
      >
        {feature.icon}
      </div>
      <div>
        <h3 className="text-lg font-bold text-white mb-1">{feature.title}</h3>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "oklch(0.68 0.04 245)" }}
        >
          {feature.desc}
        </p>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="services" className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, oklch(0.65 0.27 305 / 0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 tracking-widest uppercase"
            style={{
              background: "oklch(0.65 0.27 305 / 0.1)",
              border: "1px solid oklch(0.65 0.27 305 / 0.25)",
              color: "oklch(0.65 0.27 305)",
            }}
          >
            Our Advantages
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Why{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.27 305), oklch(0.60 0.22 259))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Choose Us?
            </span>
          </h2>
          <p
            className="mt-3 text-base"
            style={{ color: "oklch(0.68 0.04 245)" }}
          >
            Everything you need to get your business online — fast, affordable,
            and professional.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.slice(0, 3).map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
          <div className="hidden lg:block" />
          {features.slice(3).map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i + 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
