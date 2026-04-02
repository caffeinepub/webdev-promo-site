import { useEffect, useState } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(5, 11, 22, 0.85)" : "rgba(5, 11, 22, 0.4)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: scrolled
          ? "1px solid oklch(0.60 0.22 259 / 0.2)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 30px oklch(0.082 0.03 250 / 0.8)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#home"
            className="text-xl font-black tracking-wide"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.82 0.15 197), oklch(0.65 0.27 305))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
            data-ocid="nav.link"
          >
            ⚡ ELITE WEBCRAFT
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200 hover:text-white"
                style={{ color: "oklch(0.68 0.04 245)" }}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA button */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-bold text-white transition-all duration-300 btn-glow-blue"
            data-ocid="nav.primary_button"
          >
            Let&apos;s Build →
          </a>

          {/* Hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md"
            style={{ color: "oklch(0.82 0.15 197)" }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            <div
              className="w-5 h-0.5 bg-current mb-1 transition-all"
              style={{
                transform: menuOpen
                  ? "rotate(45deg) translate(3px, 3px)"
                  : "none",
              }}
            />
            <div
              className="w-5 h-0.5 bg-current mb-1 transition-all"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <div
              className="w-5 h-0.5 bg-current transition-all"
              style={{
                transform: menuOpen
                  ? "rotate(-45deg) translate(3px, -3px)"
                  : "none",
              }}
            />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden py-4 flex flex-col gap-3"
            style={{ borderTop: "1px solid oklch(0.94 0.02 245 / 0.08)" }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2 py-2 text-sm font-medium"
                style={{ color: "oklch(0.68 0.04 245)" }}
                onClick={() => setMenuOpen(false)}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mx-2 mt-2 py-2.5 rounded-full text-sm font-bold text-white text-center btn-glow-blue"
              data-ocid="nav.primary_button"
            >
              Let&apos;s Build →
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
