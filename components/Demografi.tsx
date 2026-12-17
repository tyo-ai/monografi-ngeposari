"use client";

import Section from "./Section";
import ClickablePhoto from "./ClickablePhoto";
import { DEMOGRAFI_DATA } from "@/app/data";

export default function Demografi() {
  const {
    ringkasan,
    populasi,
    kelompokUsia,
    mataPencaharian,
    pendidikan,
  } = DEMOGRAFI_DATA;

  const totalPenduduk = ringkasan.totalPenduduk;
  const totalPekerjaan = mataPencaharian.reduce((sum, item) => sum + item.jumlah, 0);
  const totalPendidikan = pendidikan.reduce((sum, item) => sum + item.jumlah, 0);
  const totalUsia = kelompokUsia.reduce((sum, item) => sum + item.jumlah, 0);

  return (
    <Section
      id="demografi"
      number="03"
      title="Demografi"
      subtitle="Profil Kependudukan Padukuhan Kangkung A"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Foto Warga, Komposisi Jenis Kelamin & Kelompok Usia */}
        <div className="lg:col-span-6 space-y-6">
          <ClickablePhoto
            index={3}
            src="/images/demografi-petani.jpg"
            alt="Warga Padukuhan Kangkung A di kawasan lahan kering perbukitan karst"
            plate="Pl. 03"
            captionTitle="Warga Padukuhan Kangkung A"
            captionRight={`± ${ringkasan.totalPenduduk} Jiwa · ${ringkasan.totalKK} KK`}
            maxHeight="max-h-[300px]"
          />

          {/* Ringkasan & Tabel Komposisi Jenis Kelamin */}
          <div>
            <div className="flex items-baseline justify-between mb-2 pb-1 border-b border-slate-200">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#1b3d2b] font-bold">
                Komposisi Penduduk &amp; Jenis Kelamin
              </h3>
              <span className="font-mono text-[11px] text-slate-500 tabular">
                {ringkasan.totalKK} Kepala Keluarga (KK)
              </span>
            </div>
            <div className="overflow-x-auto border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#1b3d2b] bg-slate-100">
                    <th className="font-mono text-xs uppercase tracking-wider text-slate-700 py-2.5 px-3">
                      Wilayah (1 RW · 3 RT)
                    </th>
                    <th className="font-mono text-xs uppercase tracking-wider text-slate-700 py-2.5 px-3 text-right">
                      Laki-laki
                    </th>
                    <th className="font-mono text-xs uppercase tracking-wider text-slate-700 py-2.5 px-3 text-right">
                      Perempuan
                    </th>
                    <th className="font-mono text-xs uppercase tracking-wider text-slate-700 py-2.5 px-3 text-right">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {populasi.map((row, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-emerald-50/40 transition-colors bg-white"
                    >
                      <td className="py-2.5 px-3 text-sm text-slate-800 font-medium">
                        {row.sumber}
                      </td>
                      <td className="py-2.5 px-3 text-sm font-mono tabular text-right text-slate-700">
                        {row.lakiLaki}
                      </td>
                      <td className="py-2.5 px-3 text-sm font-mono tabular text-right text-slate-700">
                        {row.perempuan}
                      </td>
                      <td className="py-2.5 px-3 text-sm font-mono tabular text-right font-bold text-[#a9492a]">
                        {row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bar Proporsi Laki-laki vs Perempuan */}
            <div className="mt-3 p-3 bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex justify-between font-mono text-[11px] text-slate-600">
                <span>Laki-laki: {ringkasan.lakiLaki} Jiwa ({ringkasan.lakiLakiPersen})</span>
                <span>Perempuan: {ringkasan.perempuan} Jiwa ({ringkasan.perempuanPersen})</span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden flex">
                <div
                  className="bg-[#1b3d2b] h-full"
                  style={{ width: `${(ringkasan.lakiLaki / totalPenduduk) * 100}%` }}
                  title={`Laki-laki: ${ringkasan.lakiLaki} Jiwa (${ringkasan.lakiLakiPersen})`}
                />
                <div
                  className="bg-[#a9492a] h-full"
                  style={{ width: `${(ringkasan.perempuan / totalPenduduk) * 100}%` }}
                  title={`Perempuan: ${ringkasan.perempuan} Jiwa (${ringkasan.perempuanPersen})`}
                />
              </div>
            </div>
          </div>

          {/* Kelompok Usia */}
          <div>
            <div className="flex items-baseline justify-between border-b-2 border-[#1b3d2b] pb-2 mb-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#1b3d2b] font-bold">
                Komposisi Kelompok Usia
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-bold tabular">
                Total {totalUsia} Jiwa
              </span>
            </div>
            <div className="space-y-2.5 bg-slate-50/70 border border-slate-200 p-3.5">
              {kelompokUsia.map((item, idx) => {
                const pct = ((item.jumlah / totalUsia) * 100).toFixed(1);
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-baseline justify-between text-xs sm:text-sm">
                      <span className="text-slate-700 font-medium">
                        {item.kelompok}{" "}
                        <span className="font-mono text-[11px] text-slate-400">
                          ({item.rentang})
                        </span>
                      </span>
                      <span className="font-mono text-slate-800 font-bold tabular">
                        {item.jumlah} Jiwa{" "}
                        <span className="text-[11px] font-normal text-slate-500">
                          ({pct}%)
                        </span>
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-700 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Rincian Mata Pencaharian & Tingkat Pendidikan */}
        <div className="lg:col-span-6 space-y-6">
          {/* Mata Pencaharian / Pekerjaan Utama */}
          <div>
            <div className="flex items-baseline justify-between border-b-2 border-[#1b3d2b] pb-2 mb-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#1b3d2b] font-bold">
                Mata Pencaharian / Pekerjaan Utama
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-bold tabular">
                {totalPekerjaan} Orang
              </span>
            </div>

            <div className="border border-slate-200 bg-slate-50/50 divide-y divide-slate-200">
              {mataPencaharian.map((item, idx) => {
                const pct = ((item.jumlah / totalPekerjaan) * 100).toFixed(1);
                return (
                  <div key={idx} className="px-3.5 py-2.5 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-slate-700 font-medium">{item.nama}</span>
                      <span className="font-mono font-bold text-slate-800 tabular shrink-0">
                        {item.jumlah} Orang
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1b3d2b] rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tingkat Pendidikan */}
          <div>
            <div className="flex items-baseline justify-between border-b-2 border-[#1b3d2b] pb-2 mb-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#1b3d2b] font-bold">
                Tingkat Pendidikan Penduduk
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-bold tabular">
                {totalPendidikan} Jiwa
              </span>
            </div>

            <div className="border border-slate-200 bg-slate-50/50 divide-y divide-slate-200">
              {pendidikan.map((item, idx) => {
                const pct = ((item.jumlah / totalPendidikan) * 100).toFixed(1);
                return (
                  <div key={idx} className="px-3.5 py-2.5 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-slate-700 font-medium">{item.tingkat}</span>
                      <span className="font-mono font-bold text-slate-800 tabular shrink-0">
                        {item.jumlah} Jiwa
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#a9492a] rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
