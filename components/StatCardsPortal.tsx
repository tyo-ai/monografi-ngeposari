"use client";

import { useRouter } from "next/navigation";

export default function StatCardsPortal() {
  const router = useRouter();
  const cards = [
    {
      title: "Struktur Wilayah",
      value: "1 RW · 3 RT",
      unit: "16,75 km²",
      desc: "1.675 Ha · RT 01-03 · RW 06",
      barColor: "bg-emerald-600",
    },
    {
      title: "Jumlah Penduduk",
      value: "± 432",
      unit: "Jiwa",
      desc: "214 L (49,5%) · 218 P (50,5%)",
      barColor: "bg-[#a9492a]",
    },
    {
      title: "Kepala Keluarga",
      value: "144",
      unit: "KK",
      desc: "Balai Padukuhan (2M29+X8F)",
      barColor: "bg-slate-700",
    },
    {
      title: "Koordinat & Akses",
      value: "-8.0008",
      unit: "110.6683",
      desc: "8°0'3\"S 110°40'6\"E · Jl. Nasional III",
      barColor: "bg-amber-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((item, idx) => (
        <div
          key={idx}
          onClick={() => router.push("/kalender")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              router.push("/kalender");
            }
          }}
          title="Klik untuk membuka halaman Kalender Jawa"
          className="bg-white border border-slate-200 rounded-xl shadow-xs p-4 flex flex-col justify-between relative overflow-hidden hover:shadow-md hover:border-emerald-700/50 hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <div className={`absolute top-0 left-0 right-0 h-1 ${item.barColor}`} />
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-semibold block">
              {item.title}
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-display text-2xl sm:text-3xl font-bold text-slate-800 tabular">
                {item.value}
              </span>
              <span className="text-xs font-mono font-medium text-slate-500">
                {item.unit}
              </span>
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>{item.desc}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
