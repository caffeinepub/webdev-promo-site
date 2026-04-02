export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919400664034"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl text-white shadow-lg animate-bounce-cta"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.72 0.20 145), oklch(0.60 0.18 145))",
        boxShadow:
          "0 0 20px oklch(0.72 0.20 145 / 0.5), 0 0 40px oklch(0.72 0.20 145 / 0.25)",
      }}
      aria-label="Contact on WhatsApp"
      data-ocid="whatsapp.button"
    >
      💬
    </a>
  );
}
