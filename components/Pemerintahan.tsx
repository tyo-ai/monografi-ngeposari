"use client";

import Section from "./Section";
import Row from "./Row";
import CapStempel from "./CapStempel";
import ClickablePhoto from "./ClickablePhoto";
import { PEMERINTAHAN_DATA, PADUKUHAN_INFO } from "@/app/data";

export default function Pemerintahan() {
  const { ringkasan, padukuhanList } = PEMERINTAHAN_DATA;

  return (
    <Section
      id="pemerintahan"
      number="02"
      title="Pemerintahan"
      subtitle="Administrasi Padukuhan Kangkung A"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Foto Papan Nama Kalurahan & Struktur Administrasi */}
        <div className="lg:col-span-5 space-y-6">
          <ClickablePhoto
            index={2}
            src="/images/kantor-kalurahan.jpg"
            alt="Papan nama resmi Kalurahan Ngeposari di Jl. Nasional III Wonosari–Semanu"
            plate="Pl. 02"
            captionTitle="Kalurahan Ngeposari · Kangkung A"
            captionRight="Jl. Nasional III"
            maxHeight="max-h-[340px]"
          />

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#1b3d2b] font-bold mb-2 pb-1 border-b border-slate-200">
              Struktur Administratif Padukuhan
            </h3>
            <dl className="border-t border-slate-200 bg-slate-50/50">
              <Row label="Padukuhan" value={ringkasan.padukuhan} />
              <Row label="Struktur Wilayah" value={ringkasan.strukturWilayah} mono />
              <Row label="Luas Wilayah" value={ringkasan.luasWilayah} mono />
              <Row label="Titik Pusat" value={ringkasan.landmark} />
              <Row label="Plus Code" value={ringkasan.plusCode} mono />
              <Row label="Akses Utama" value={ringkasan.aksesUtama} />
              <Row label="Kode Pos" value={ringkasan.kodePos} mono />
            </dl>
          </div>

          {/* Box Cap Resmi & Lokasi Pelayanan */}
          <div className="p-4 bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
            <div className="space-y-1 font-mono text-xs">
              <span className="text-[#1b3d2b] font-bold uppercase block">
                Balai Padukuhan Kangkung A
              </span>
              <p className="text-slate-600">Plus Code: 2M29+X8F</p>
              <p className="text-slate-400 text-[11px]">
                Jl. Nasional III (Jl. Wonosari–Semanu)
              </p>
              <a
                href={PADUKUHAN_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#a9492a] hover:underline font-semibold pt-1"
              >
                <span>Buka di Google Maps</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <CapStempel size={72} />
          </div>
        </div>

        {/* Kolom Kanan: Daftar Sembilan Belas Padukuhan (Kangkung A disorot) */}
        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between border-b-2 border-[#1b3d2b] pb-2 mb-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#1b3d2b] font-bold">
              Daftar Padukuhan di Kalurahan Ngeposari
            </h3>
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-bold">
              Luas (Ha)
            </span>
          </div>

          <ol className="border border-slate-200 bg-white">
            {padukuhanList.map((p, idx) => {
              const isEven = idx % 2 === 0;
              const isKangkungA = p.nama === "Kangkung A";
              return (
                <li
                  key={p.nomor}
                  className={`py-2 px-3 flex items-baseline justify-between border-b border-slate-100 ${
                    isKangkungA
                      ? "bg-emerald-50/90 border-l-4 border-l-[#1b3d2b]"
                      : isEven
                        ? "bg-slate-50/70"
                        : "bg-white"
                  } hover:bg-emerald-50/60 transition-colors duration-150`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-slate-400 tabular w-6">
                      {p.nomor}
                    </span>
                    <span
                      className={`text-sm sm:text-base ${
                        isKangkungA
                          ? "text-[#1b3d2b] font-bold"
                          : "text-slate-800 font-medium"
                      }`}
                    >
                      {p.nama}
                    </span>
                    {isKangkungA && (
                      <span className="font-mono text-[10px] uppercase text-white bg-[#1b3d2b] px-1.5 py-0.5 font-bold">
                        Wilayah Ini
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-sm sm:text-base text-slate-800 tabular text-right font-bold">
                    {p.luasHa}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
