"use client";

import { useEffect, useState } from "react";
import LogoNgeposari from "./LogoNgeposari";

// Diset hanya di client (useEffect / navigasi), sehingga SSR & first-load hydration selalu sinkron,
// namun navigasi balik dari halaman /kalender tidak mengulang splash screen.
let hasShownSplashInSession = false;

export function markSplashSeen() {
  hasShownSplashInSession = true;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem("ngeposari_splash_seen", "1");
    } catch {
      // Abaikan jika sessionStorage tidak tersedia
    }
  }
}

export function hasSplashBeenSeen() {
  return hasShownSplashInSession;
}

type SplashPhase = "enter" | "visible" | "leaving" | "done";

export default function SplashScreen() {
  const [phase, setPhase] = useState<SplashPhase>(() =>
    hasShownSplashInSession ? "done" : "enter"
  );

  useEffect(() => {
    if (hasShownSplashInSession) {
      setPhase("done");
      return;
    }

    try {
      if (window.sessionStorage.getItem("ngeposari_splash_seen") === "1") {
        hasShownSplashInSession = true;
        setPhase("done");
        return;
      }
    } catch {
      // Abaikan jika sessionStorage tidak tersedia
    }

    markSplashSeen();

    const enterTimer = window.setTimeout(() => {
      setPhase("visible");
    }, 40);

    const leaveTimer = window.setTimeout(() => {
      setPhase("leaving");
    }, 1500);

    const doneTimer = window.setTimeout(() => {
      hasShownSplashInSession = true;
      setPhase("done");
    }, 2150);

    return () => {
      window.clearTimeout(enterTimer);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const handleDismiss = () => {
    if (phase === "leaving" || phase === "done") return;
    setPhase("leaving");
    window.setTimeout(() => {
      hasShownSplashInSession = true;
      setPhase("done");
    }, 600);
  };

  if (phase === "done") return null;

  const isVisible = phase === "visible";
  const isLeaving = phase === "leaving";

  return (
    <div
      role="status"
      aria-label="Memuat Padukuhan Kangkung A, Kalurahan Ngeposari"
      onClick={handleDismiss}
      style={{
        transition:
          "opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), visibility 650ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center px-6 select-none cursor-pointer bg-[#142e20] text-white ${
        isLeaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        style={{
          transition:
            "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`flex flex-col items-center text-center max-w-md ${
          isVisible
            ? "opacity-100 translate-y-0"
            : isLeaving
              ? "opacity-0 -translate-y-2"
              : "opacity-0 translate-y-2"
        }`}
      >
        <div className="mb-5">
          <LogoNgeposari size={104} />
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Padukuhan Kangkung A
        </h2>

        <p className="mt-1.5 text-xs sm:text-sm text-white/75">
          Kalurahan Ngeposari · Kapanewon Semanu · Gunungkidul
        </p>

        {/* Loading bar putih sederhana */}
        <div className="mt-6 w-36 h-[2px] bg-white/20 rounded-full overflow-hidden">
          <div
            style={{
              transition: "transform 1350ms cubic-bezier(0.22, 1, 0.36, 1)",
              transformOrigin: "left center",
              transform: isVisible || isLeaving ? "scaleX(1)" : "scaleX(0)",
            }}
            className="w-full h-full bg-white"
          />
        </div>
      </div>
    </div>
  );
}
