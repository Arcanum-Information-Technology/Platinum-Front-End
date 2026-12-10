"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  const dismiss = () => {
    setFading(true);
    try {
      sessionStorage.setItem("ph_splash_shown", "1");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setTimeout(() => setVisible(false), 650);
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem("ph_splash_shown") === "1") {
        const immediate = setTimeout(() => setVisible(false), 0);
        return () => clearTimeout(immediate);
      }
    } catch {
      // Ignore storage errors
    }

    // Fallback timeout in case video stalls or fails to fire onEnded
    const fallback = setTimeout(dismiss, 7500);
    return () => clearTimeout(fallback);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0B0F17] flex items-center justify-center transition-opacity duration-700 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-label="Platinum Hospitality Intro"
    >
      <video
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={dismiss}
        className="w-full h-full object-cover"
      >
        <source src="/videos/splash.mp4" type="video/mp4" />
      </video>

      <button
        type="button"
        onClick={dismiss}
        className="absolute bottom-7 right-7 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/55 border border-[#d4af63]/50 backdrop-blur-md text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e6cf9f] hover:bg-[#d4af63]/20 hover:border-[#f5da93] transition-all cursor-pointer"
      >
        <span>Skip Intro</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#d4af63]" />
      </button>
    </div>
  );
}
