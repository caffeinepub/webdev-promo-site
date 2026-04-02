export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="relative py-12 border-t"
      style={{ borderColor: "oklch(0.94 0.02 245 / 0.08)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <span
              className="text-xl font-black"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.82 0.15 197), oklch(0.65 0.27 305))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ⚡ ELITE WEBCRAFT
            </span>
            <span className="text-xs" style={{ color: "oklch(0.68 0.04 245)" }}>
              Professional websites for small businesses
            </span>
          </div>

          {/* Nav */}
          <div className="flex flex-wrap justify-center gap-6">
            {["Services", "Pricing", "Portfolio", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm transition-colors hover:text-white"
                style={{ color: "oklch(0.68 0.04 245)" }}
              >
                {l}
              </a>
            ))}
          </div>

          {/* Attribution */}
          <div
            className="text-xs text-center"
            style={{ color: "oklch(0.50 0.03 245)" }}
          >
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "oklch(0.68 0.04 245)" }}
            >
              caffeine.ai
            </a>
          </div>
        </div>

        {/* Contact CTA bar */}
        <div
          className="mt-10 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            background: "oklch(0.72 0.20 145 / 0.08)",
            border: "1px solid oklch(0.72 0.20 145 / 0.2)",
          }}
        >
          <div>
            <div className="font-bold text-white text-base">
              Ready to get started?
            </div>
            <div className="text-sm" style={{ color: "oklch(0.68 0.04 245)" }}>
              📞 8606004034 &nbsp;|&nbsp; 💬 WhatsApp: 9400664034
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="https://wa.me/919400664034"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-full text-sm font-bold text-white btn-glow-green"
              data-ocid="footer.primary_button"
            >
              💬 WhatsApp
            </a>
            <a
              href="tel:+918606004034"
              className="px-6 py-2.5 rounded-full text-sm font-bold text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.60 0.22 259), oklch(0.65 0.27 305))",
                boxShadow: "0 0 15px oklch(0.60 0.22 259 / 0.3)",
              }}
              data-ocid="footer.phone_button"
            >
              📞 Call Now
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
