import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

const basicFeatures = [
  "Simple static website",
  "Clean modern layout",
  "Mobile friendly",
  "Fast delivery (24-48h)",
  "Free basic SEO",
];

const premiumFeatures = [
  "Fully animated website",
  "Custom unique design",
  "Smooth transitions",
  "Advanced UI effects",
  "Unique branding package",
  "Priority support",
];

export default function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const basicPrice = useCountUp(500, 1200, visible);
  const premiumPrice = useCountUp(1500, 1600, visible);

  return (
    <section id="pricing" className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.60 0.22 259 / 0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 tracking-widest uppercase"
            style={{
              background: "oklch(0.60 0.22 259 / 0.1)",
              border: "1px solid oklch(0.60 0.22 259 / 0.25)",
              color: "oklch(0.82 0.15 197)",
            }}
          >
            Simple Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Simple,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.82 0.15 197), oklch(0.60 0.22 259))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Affordable
            </span>{" "}
            Pricing
          </h2>
          <p
            className="mt-3 text-base"
            style={{ color: "oklch(0.68 0.04 245)" }}
          >
            No hidden fees. Get your website live without breaking the bank.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-8 items-stretch">
          {/* Basic */}
          <div
            className="glass rounded-2xl p-8 flex-1 max-w-sm card-hover-cyan flex flex-col"
            style={{ border: "1px solid oklch(0.94 0.02 245 / 0.1)" }}
            data-ocid="pricing.card.1"
          >
            <div className="mb-6">
              <div
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "oklch(0.82 0.15 197)" }}
              >
                Starter
              </div>
              <div className="text-5xl font-black text-white">
                ₹
                <span
                  style={{
                    animation: visible ? "counter-pulse 0.3s ease" : "none",
                  }}
                >
                  {basicPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <div
                className="text-sm mt-1"
                style={{ color: "oklch(0.68 0.04 245)" }}
              >
                One-time payment
              </div>
            </div>
            <div className="text-lg font-bold text-white mb-1">Basic Plan</div>
            <p
              className="text-sm mb-6"
              style={{ color: "oklch(0.68 0.04 245)" }}
            >
              Perfect for shops & small businesses getting started online.
            </p>
            <ul className="space-y-3 mb-8 flex-1">
              {basicFeatures.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "oklch(0.78 0.04 245)" }}
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs"
                    style={{
                      background: "oklch(0.82 0.15 197 / 0.15)",
                      color: "oklch(0.82 0.15 197)",
                    }}
                  >
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center py-3 rounded-xl font-bold text-white transition-all duration-300"
              style={{
                background: "oklch(0.60 0.22 259 / 0.2)",
                border: "1px solid oklch(0.60 0.22 259 / 0.4)",
              }}
              data-ocid="pricing.primary_button"
            >
              Get Started →
            </a>
          </div>

          {/* Premium */}
          <div
            className="glass rounded-2xl p-8 flex-1 max-w-sm flex flex-col relative overflow-hidden animate-pulse-neon-purple"
            style={{ border: "1.5px solid oklch(0.65 0.27 305 / 0.8)" }}
            data-ocid="pricing.card.2"
          >
            <div
              className="absolute top-0 right-0 text-xs font-bold px-4 py-1.5 rounded-bl-xl rounded-tr-2xl"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.27 305), oklch(0.60 0.22 259))",
                color: "white",
              }}
            >
              ⭐ Most Popular
            </div>

            <div className="mb-6">
              <div
                className="text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "oklch(0.65 0.27 305)" }}
              >
                Pro
              </div>
              <div className="text-5xl font-black text-white">
                ₹<span>{premiumPrice.toLocaleString("en-IN")}</span>
              </div>
              <div
                className="text-sm mt-1"
                style={{ color: "oklch(0.68 0.04 245)" }}
              >
                One-time payment
              </div>
            </div>
            <div className="text-lg font-bold text-white mb-1">
              Premium Plan
            </div>
            <p
              className="text-sm mb-6"
              style={{ color: "oklch(0.68 0.04 245)" }}
            >
              For businesses that want to stand out with a stunning animated
              website.
            </p>
            <ul className="space-y-3 mb-8 flex-1">
              {premiumFeatures.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "oklch(0.78 0.04 245)" }}
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs"
                    style={{
                      background: "oklch(0.65 0.27 305 / 0.2)",
                      color: "oklch(0.65 0.27 305)",
                    }}
                  >
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center py-3 rounded-xl font-bold text-white btn-glow-purple"
              data-ocid="pricing.primary_button"
            >
              Get Premium →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
