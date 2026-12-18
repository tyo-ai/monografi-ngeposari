"use client";

import { useRouter } from "next/navigation";
import CapStempel from "./CapStempel";
import { PADUKUHAN_INFO } from "@/app/data";

export default function InformasiWilayahPortal() {
  const router = useRouter();

  return (
    <section
      onClick={() => router.push("/kalender")}
      title="Klik untuk membuka halaman Kalender Jawa"
      className="bg-white border border-slate-200 shadow-xs mb-8 overflow-hidden rounded-2xl cursor-pointer hover:border-emerald-700/40 transition-colors"
    >
      <div className="bg-[#1b3d2b] text-white px-5 py-3.5 flex items-center justify-between border-b-2 border-[#a9492a]">
        <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-white">
          Layanan &amp; Warta Padukuhan Kangkung A
        </h2>
        <span className="font-mono text-xs text-emerald-200 uppercase tracking-wider">
          Informasi Wilayah
        </span>
      </div>

      <div className="p-5 sm:p-7">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Titik Pusat & Layanan */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 flex flex-col justify-between hover:shadow-xs transition-shadow">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#1b3d2b] font-bold block mb-1">
                Titik Pusat
              </span>
              <h3 className="font-display text-base font-bold text-slate-800">
                Balai Padukuhan Kangkung A
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Pusat musyawarah warga dan koordinasi kegiatan Padukuhan Kangkung A (Plus Code: 2M29+X8F).
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2 text-xs font-mono">
              <span className="text-emerald-800 font-semibold">
                Akses: Jl. Nasional III
              </span>
              <a
                href={PADUKUHAN_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[#a9492a] hover:underline font-bold shrink-0"
              >
                Maps ↗
              </a>
            </div>
          </div>

          {/* Card 2: Tradisi & Budaya */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 flex flex-col justify-between hover:shadow-xs transition-shadow">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#a9492a] font-bold block mb-1">
                Adat Tradisi
              </span>
              <h3 className="font-display text-base font-bold text-slate-800">
                Upacara Adat Tahunan
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Rasulan, selamatan Cing-cing Goling, dan pelestarian seni tradisi di Kalurahan Ngeposari.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200 text-xs font-mono text-slate-500 font-medium">
              Pelestarian Budaya Jawa
            </div>
          </div>

          {/* Card 3: Alamat Lengkap */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 flex flex-col justify-between hover:shadow-xs transition-shadow">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#1b3d2b] font-bold block mb-1">
                Alamat Wilayah
              </span>
              <h3 className="font-display text-base font-bold text-slate-800">
                Administrasi Resmi
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Padukuhan Kangkung A, Kalurahan Ngeposari, Kapanewon Semanu, Kabupaten Gunungkidul, DIY.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200 text-xs font-mono text-slate-700 font-bold tabular">
              Kode Pos: 55893
            </div>
          </div>

          {/* Card 4: Cap Stempel Resmi */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center space-y-2 hover:shadow-xs transition-shadow">
            <CapStempel size={84} />
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              Arsip Padukuhan Kangkung A
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
