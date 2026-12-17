"use client";

import Section from "./Section";
import Row from "./Row";
import ClickablePhoto from "./ClickablePhoto";
import { GEOGRAFI_DATA } from "@/app/data";

export default function Geografi() {
  return (
    <Section
      id="geografi"
      number="01"
      title="Geografi"
      subtitle="Kedudukan & Batas Wilayah"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Peta Wilayah & Jarak Tempuh */}
        <div className="lg:col-span-6 space-y-6">
          <ClickablePhoto
            index={1}
            src="/images/peta-ngeposari.jpg"
            alt="Peta wilayah administratif Padukuhan Kangkung A, Kalurahan Ngeposari skala 1:18.000"
            plate="Pl. 01"
            captionTitle="Peta Wilayah Padukuhan Kangkung A & Ngeposari"
            captionRight={'8°0\'3"S 110°40\'6"E (-8.0008, 110.6683)'}
            maxHeight="max-h-[360px]"
          />

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#1b3d2b] font-bold mb-2 pb-1 border-b border-slate-200">
              Jarak Tempuh ke Pusat Wilayah
            </h3>
            <dl className="border-t border-slate-200 bg-slate-50/50">
              {GEOGRAFI_DATA.jarak.map((item, idx) => (
                <Row
                  key={idx}
                  label={`Ke ${item.tujuan}`}
                  value={item.jarak}
                  mono
                />
              ))}
            </dl>
          </div>
        </div>

        {/* Kolom Kanan: Administrasi & Batas Wilayah */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#1b3d2b] font-bold mb-2 pb-1 border-b border-slate-200">
              Administrasi &amp; Lokasi Padukuhan
            </h3>
            <dl className="border-t border-slate-200 bg-slate-50/50">
              <Row label="Padukuhan" value={GEOGRAFI_DATA.padukuhan} />
              <Row label="Kalurahan / Desa" value={GEOGRAFI_DATA.kalurahan} />
              <Row label="Kapanewon" value={GEOGRAFI_DATA.kapanewon} />
              <Row label="Kabupaten" value={GEOGRAFI_DATA.kabupaten} />
              <Row label="Provinsi" value={GEOGRAFI_DATA.provinsi} />
              <Row label="Kode Pos" value={GEOGRAFI_DATA.kodePos} mono />
              <Row label="Akses Utama" value={GEOGRAFI_DATA.aksesUtama} />
              <Row label="Titik Pusat" value={GEOGRAFI_DATA.landmark} />
              <Row label="Koordinat Peta" value={GEOGRAFI_DATA.koordinat} mono />
            </dl>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#1b3d2b] font-bold mb-2 pb-1 border-b border-slate-200">
              Batas Wilayah Padukuhan Kangkung A
            </h3>
            <dl className="border-t border-slate-200 bg-slate-50/50">
              <Row label="Batas Utara" value={GEOGRAFI_DATA.batas.utara} />
              <Row label="Batas Selatan" value={GEOGRAFI_DATA.batas.selatan} />
              <Row label="Batas Barat" value={GEOGRAFI_DATA.batas.barat} />
              <Row label="Batas Timur" value={GEOGRAFI_DATA.batas.timur} />
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
}
