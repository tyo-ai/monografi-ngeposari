"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import KalenderJawa from "@/components/KalenderJawa";
import LogoNgeposari from "@/components/LogoNgeposari";
import { markSplashSeen } from "@/components/SplashScreen";

export default function KalenderPage() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    markSplashSeen();
    const timer = window.requestAnimationFrame(() => {
      setIsVisible(true);
    });
    return () => window.cancelAnimationFrame(timer);
  }, []);

  const handleBack = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isLeaving) return;
    markSplashSeen();
    setIsLeaving(true);
    window.setTimeout(() => {
      router.push("/");
    }, 220);
  };

  return (
    <div
      style={{
        transition: "opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans ${
        isVisible && !isLeaving ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Header bar disamakan tinggi, padding, dan container-nya dengan halaman utama */}
      <header className="w-full bg-[#1b3d2b] text-white">
        <div className="bg-[#142e20] min-h-14 flex items-center text-xs py-2 px-4 border-b border-white/10">
          <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-3 font-mono">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-emerald-400/40 bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white text-xs font-medium transition-colors cursor-pointer shrink-0"
            >
              <span aria-hidden="true">←</span>
              <span>Kembali</span>
            </button>

            <div className="flex items-center gap-2.5 text-emerald-200 ml-auto min-w-0">
              <span className="hidden sm:inline truncate">
                Padukuhan Kangkung A · Kalurahan Ngeposari
              </span>
              <span className="sm:hidden truncate text-[11px]">
                Kangkung A · Ngeposari
              </span>
              <LogoNgeposari size={28} className="shrink-0" />
            </div>
          </div>
        </div>
      </header>

      {/* Konten Utama (max-width, padding, dan margin sama dengan halaman utama) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <KalenderJawa />
      </main>
    </div>
  );
}
