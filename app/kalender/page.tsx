"use client";

import Link from "next/link";
import KalenderJawa from "@/components/KalenderJawa";
import LogoNgeposari from "@/components/LogoNgeposari";

export default function KalenderPage() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">
      {/* Header bar disamakan tinggi, padding, dan container-nya dengan halaman utama */}
      <header className="w-full bg-[#1b3d2b] text-white">
        <div className="bg-[#142e20] min-h-14 flex items-center text-xs py-2 px-4 border-b border-white/10">
          <div className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 font-mono">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-emerald-400/40 bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white text-xs font-medium transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Kembali</span>
            </Link>

            <div className="flex items-center gap-2.5 text-emerald-200">
              <LogoNgeposari size={24} className="shrink-0" />
              <span>Padukuhan Kangkung A</span>
              <span>·</span>
              <span>Kalurahan Ngeposari</span>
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
