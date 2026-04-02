import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFadeOut(true), 1900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        background:
          "linear-gradient(135deg, #050B16 0%, #071A2D 50%, #0D1F3C 100%)",
        animation: fadeOut ? "loading-fade-out 0.7s ease forwards" : "none",
      }}
    >
      {/* Decorative rings */}
      <div
        className="absolute w-96 h-96 rounded-full"
        style={{
          border: "1px solid oklch(0.82 0.15 197 / 0.15)",
          animation: "spin-slow 20s linear infinite",
        }}
      />
      <div
        className="absolute w-64 h-64 rounded-full"
        style={{
          border: "1px solid oklch(0.65 0.27 305 / 0.2)",
          animation: "spin-slow 14s linear infinite reverse",
        }}
      />

      {/* Logo */}
      <div className="relative flex flex-col items-center">
        <div
          className="text-4xl md:text-6xl font-black tracking-widest"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.82 0.15 197), oklch(0.60 0.22 259), oklch(0.65 0.27 305))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            animation:
              "logo-reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
            textShadow: "none",
            filter: "drop-shadow(0 0 30px oklch(0.60 0.22 259 / 0.6))",
          }}
        >
          ⚡ ELITE WEBCRAFT
        </div>
        <div
          className="mt-3 text-sm tracking-[0.4em] uppercase"
          style={{
            color: "oklch(0.68 0.04 245)",
            opacity: 0,
            animation: "fade-slide-up 0.6s ease 0.8s forwards",
          }}
        >
          Professional Web Solutions
        </div>
      </div>

      {/* Loading bar */}
      <div
        className="absolute bottom-16 w-48 h-0.5 rounded-full overflow-hidden"
        style={{ background: "oklch(0.94 0.02 245 / 0.1)" }}
      >
        <div
          className="h-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.82 0.15 197), oklch(0.65 0.27 305))",
            width: "100%",
            transformOrigin: "left",
            animation: "loading-bar 1.8s ease-out forwards",
          }}
        />
      </div>

      <style>{`
        @keyframes loading-bar {
          0% { transform: scaleX(0); transform-origin: left; }
          100% { transform: scaleX(1); transform-origin: left; }
        }
      `}</style>
    </div>
  );
}
