import LogoNgeposari from "./LogoNgeposari";
import { PADUKUHAN_INFO } from "@/app/data";

export default function FooterPortal() {
  return (
    <footer className="w-full bg-[#142e20] text-slate-300 text-xs mt-12 border-t-4 border-[#a9492a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Kolom 1: Logo & Nama */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white border border-slate-300">
                <LogoNgeposari size={42} />
              </div>
              <div>
                <h3 className="font-display text-lg text-white font-bold">
                  Padukuhan Kangkung A
                </h3>
                <span className="font-mono text-[11px] text-emerald-400">
                  Kalurahan Ngeposari · Semanu
                </span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Dokumen monografi dan arsip data wilayah Padukuhan Kangkung A,
              Kalurahan Ngeposari, Kapanewon Semanu, Kabupaten Gunungkidul,
              Daerah Istimewa Yogyakarta 55893.
            </p>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div className="space-y-3 font-mono">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-emerald-800/80 pb-2">
              Daftar Section
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#perkenalan" className="hover:text-emerald-300">
                  00 Perkenalan Monografi
                </a>
              </li>
              <li>
                <a href="#geografi" className="hover:text-emerald-300">
                  01 Geografi &amp; Wilayah
                </a>
              </li>
              <li>
                <a href="#pemerintahan" className="hover:text-emerald-300">
                  02 Pemerintahan &amp; Padukuhan
                </a>
              </li>
              <li>
                <a href="#demografi" className="hover:text-emerald-300">
                  03 Demografi Penduduk
                </a>
              </li>
              <li>
                <a href="#ekonomi" className="hover:text-emerald-300">
                  04 Potensi Ekonomi
                </a>
              </li>
              <li>
                <a href="#wisata" className="hover:text-emerald-300">
                  05 Ruang Alam &amp; Budaya
                </a>
              </li>
              <li>
                <a href="/kalender" className="hover:text-emerald-300">
                  06 Kalender Gregorian &amp; Jawa
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Akses & Landmark */}
          <div className="space-y-3 font-mono">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-emerald-800/80 pb-2">
              Akses &amp; Landmark
            </h4>
            <div className="space-y-2 text-slate-400 text-xs">
              <p className="text-white">Balai Padukuhan Kangkung A</p>
              <p>Plus Code: 2M29+X8F</p>
              <p>Akses Utama: Jl. Nasional III</p>
              <p>(Jl. Wonosari–Semanu)</p>
            </div>
          </div>

          {/* Kolom 4: Alamat & Wilayah */}
          <div className="space-y-3 font-mono">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-emerald-800/80 pb-2">
              Alamat Lengkap
            </h4>
            <div className="space-y-2 text-slate-400 text-xs leading-relaxed">
              <p className="text-white">Padukuhan Kangkung A</p>
              <p>Kalurahan Ngeposari, Kapanewon Semanu</p>
              <p>Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta 55893</p>
              <p className="pt-1 tabular">
                <a
                  href={PADUKUHAN_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  <span>Koordinat: 8°0&apos;3&quot;S 110°40&apos;6&quot;E (-8.0008, 110.6683)</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
