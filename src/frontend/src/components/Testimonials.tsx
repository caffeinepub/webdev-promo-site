import { useEffect, useState } from "react";

const testimonials = [
  {
    text: "Got my shop website in 1 day! Amazing service. The design is beautiful and my customers love it.",
    name: "Ramesh K.",
    role: "Shop Owner",
    stars: 5,
    initials: "RK",
    color: "oklch(0.82 0.15 197)",
  },
  {
    text: "Very affordable and professional. Highly recommend to anyone looking for a quality website on a budget.",
    name: "Priya S.",
    role: "Startup Founder",
    stars: 5,
    initials: "PS",
    color: "oklch(0.65 0.27 305)",
  },
  {
    text: "Best investment for my business. Website looks stunning and I got my first online order within a week!",
    name: "Anil M.",
    role: "Restaurant Owner",
    stars: 5,
    initials: "AM",
    color: "oklch(0.60 0.22 259)",
  },
];

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

function Stars({ count, animate }: { count: number; animate: boolean }) {
  return (
    <div className="flex gap-1">
      {STAR_KEYS.slice(0, count).map((key, i) => (
        <span
          key={key}
          className="text-xl"
          style={{
            display: "inline-block",
            animation: animate
              ? `star-appear 0.4s ease ${i * 0.1}s both`
              : "none",
          }}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
      setAnimKey((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[active];

  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 60% 50%, oklch(0.65 0.27 305 / 0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 tracking-widest uppercase"
            style={{
              background: "oklch(0.65 0.27 305 / 0.1)",
              border: "1px solid oklch(0.65 0.27 305 / 0.25)",
              color: "oklch(0.65 0.27 305)",
            }}
          >
            Client Reviews
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            What Our{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.27 305), oklch(0.82 0.15 197))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Clients Say
            </span>
          </h2>
        </div>

        {/* Testimonial card */}
        <div
          key={animKey}
          className="glass rounded-2xl p-8 md:p-12 text-center"
          style={{
            border: `1px solid ${current.color.replace(")", " / 0.2)")}`,
            animation: "slide-testimonial 0.5s ease forwards",
          }}
          data-ocid="testimonials.card"
        >
          {/* Avatar */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-black mx-auto mb-6"
            style={{
              background: `${current.color.replace(")", " / 0.15)")}`,
              border: `2px solid ${current.color.replace(")", " / 0.4)")}`,
              color: current.color,
              boxShadow: `0 0 20px ${current.color.replace(")", " / 0.2)")}`,
            }}
          >
            {current.initials}
          </div>

          {/* Stars */}
          <div className="flex justify-center mb-5">
            <Stars count={current.stars} animate={true} />
          </div>

          {/* Quote */}
          <blockquote
            className="text-lg md:text-xl font-medium leading-relaxed mb-6"
            style={{ color: "oklch(0.88 0.02 245)" }}
          >
            &ldquo;{current.text}&rdquo;
          </blockquote>

          {/* Author */}
          <div>
            <div className="font-bold text-white">{current.name}</div>
            <div
              className="text-sm mt-0.5"
              style={{ color: "oklch(0.68 0.04 245)" }}
            >
              {current.role}
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => {
                setActive(i);
                setAnimKey((k) => k + 1);
              }}
              className="transition-all duration-300"
              style={{
                width: i === active ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background:
                  i === active
                    ? "linear-gradient(90deg, oklch(0.82 0.15 197), oklch(0.65 0.27 305))"
                    : "oklch(0.94 0.02 245 / 0.2)",
              }}
              aria-label={`Testimonial ${i + 1}`}
              data-ocid="testimonials.toggle"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
