"use client";

import Section from "./Section";
import ClickablePhoto from "./ClickablePhoto";

export default function Perkenalan() {
  return (
    <Section
      id="perkenalan"
      number="00"
      title="Perkenalan"
      subtitle="Profil Padukuhan Kangkung A"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Teks Naskah Monografi Padukuhan Kangkung A */}
        <div className="lg:col-span-7 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-slate-700">
            <span className="float-left font-display text-[4.2rem] leading-[0.82] text-[#A9492A] pr-3 mr-1 select-none font-bold">
              P
            </span>
            adukuhan Kangkung A merupakan salah satu padukuhan di Kalurahan
            Ngeposari, Kapanewon Semanu, Kabupaten Gunungkidul, Daerah Istimewa
            Yogyakarta (Kode Pos 55893). Membentang seluas 16,75 km² (1.675
            hektare) di kawasan perbukitan karst Semanu, wilayah ini dilalui
            langsung oleh
            jalur strategis Jl. Nasional III (Jl. Wonosari–Semanu) dengan titik
            pusat aktivitas warga di Balai Padukuhan Kangkung A (Plus Code:
            2M29+X8F).
          </p>

          <p className="text-base md:text-lg leading-relaxed text-slate-700">
            Kehidupan masyarakat Padukuhan Kangkung A bertumpu pada perpaduan
            sektor agraris lahan tadah hujan, kerajinan anyaman tradisional,
            serta usaha perdagangan di sepanjang koridor Jl. Wonosari–Semanu.
            Letaknya yang terhubung dengan padukuhan sekitar seperti Kangkung B,
            Ngepos, dan Keblak menjadikan wilayah ini salah satu simpul kegiatan
            warga di bagian tengah Kalurahan Ngeposari.
          </p>

          <blockquote className="border-l-4 border-[#1b3d2b] pl-5 my-4 font-display italic text-lg md:text-xl text-[#1b3d2b] bg-emerald-50/70 py-3.5 pr-4 leading-relaxed">
            &ldquo;Padukuhan Kangkung A, Kalurahan Ngeposari, Kapanewon Semanu,
            Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta 55893.&rdquo;
          </blockquote>
        </div>

        {/* Kolom Kanan: Pelat Foto Gerbang Padukuhan & Ringkasan Identitas */}
        <div className="lg:col-span-5 space-y-4">
          <ClickablePhoto
            index={0}
            src="/images/kangkung-a.jpg"
            alt="Gapura gerbang masuk Padukuhan Kangkung A Kalurahan Ngeposari"
            plate="Pl. 00"
            captionTitle="Gapura Padukuhan Kangkung A"
            captionRight="16,75 km² (1.675 Ha) · 55893"
            maxHeight="max-h-[360px]"
          />

          {/* Identitas Monografi */}
          <div className="p-4 bg-slate-50 border border-slate-200 text-xs font-mono space-y-2">
            <span className="font-bold text-[#1b3d2b] uppercase tracking-wider block border-b border-slate-200 pb-1.5">
              Identitas Wilayah
            </span>
            <div className="flex justify-between text-slate-600">
              <span>Padukuhan:</span>
              <span className="font-bold text-emerald-800">Kangkung A</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Kalurahan / Kapanewon:</span>
              <span className="font-bold text-slate-800">Ngeposari / Semanu</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Titik Pusat:</span>
              <span className="font-bold text-amber-800">Balai Padukuhan (2M29+X8F)</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Kode Pos:</span>
              <span className="font-bold text-slate-800 tabular">55893</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
