export default function CTASection() {
  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Animated glow BG */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.60 0.22 259 / 0.12) 0%, transparent 65%)",
          animation: "glow-pulse 3.5s ease-in-out infinite",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.65 0.27 305 / 0.07) 0%, transparent 55%)",
          animation: "glow-pulse 4s ease-in-out 1s infinite",
        }}
      />

      {/* Decorative ring */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-full"
        style={{
          width: 500,
          height: 500,
          border: "1px solid oklch(0.60 0.22 259 / 0.08)",
          animation: "spin-slow 25s linear infinite",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-full"
        style={{
          width: 350,
          height: 350,
          border: "1px solid oklch(0.65 0.27 305 / 0.08)",
          animation: "spin-slow 18s linear infinite reverse",
        }}
      />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 tracking-widest uppercase"
          style={{
            background: "oklch(0.72 0.20 145 / 0.1)",
            border: "1px solid oklch(0.72 0.20 145 / 0.3)",
            color: "oklch(0.72 0.20 145)",
          }}
        >
          Get Started Today
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
          Start Your Website{" "}
          <span
            style={{
              background:
                "linear-gradient(135deg, oklch(0.82 0.15 197), oklch(0.60 0.22 259), oklch(0.65 0.27 305))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Today!
          </span>
        </h2>

        <p className="text-lg mb-8" style={{ color: "oklch(0.68 0.04 245)" }}>
          Get your business online in just 24 hours. Reach more customers, boost
          credibility, and grow your revenue.
        </p>

        {/* Contact buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <a
            href="https://wa.me/919400664034"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-lg font-black text-white btn-glow-green animate-bounce-cta"
            data-ocid="cta.primary_button"
          >
            💬 WhatsApp: 9400664034
          </a>
          <a
            href="tel:+918606004034"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-lg font-black text-white"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.60 0.22 259), oklch(0.65 0.27 305))",
              boxShadow:
                "0 0 20px oklch(0.60 0.22 259 / 0.4), 0 0 40px oklch(0.65 0.27 305 / 0.2)",
            }}
            data-ocid="cta.phone_button"
          >
            📞 Call: 8606004034
          </a>
        </div>

        <p className="mt-2 text-sm" style={{ color: "oklch(0.68 0.04 245)" }}>
          🔒 No commitments. Just a friendly chat about your project.
        </p>
      </div>
    </section>
  );
}
