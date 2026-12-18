"use client";

import React, { useEffect, useRef, useState } from "react";
import "@/public/javanese-calendar.js";
import Section from "./Section";

interface CalendarDetail {
  iso: string;
  weton: string;
  neptu: number;
  neptuDina: number;
  neptuPasaran: number;
  dina: string;
  pasaran: string;
  wuku: string;
  javanese: {
    label: string | null;
    warsa: string | null;
  };
}

interface JavaneseCalendarElement extends HTMLElement {
  value: string;
  open: boolean;
  weton: string;
  details: CalendarDetail;
}

function getTodayISO(): string {
  const now = new Date();
  const y = String(now.getFullYear()).padStart(4, "0");
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function KalenderJawa() {
  const calendarRef = useRef<JavaneseCalendarElement | null>(null);
  const [selectedInfo, setSelectedInfo] = useState<CalendarDetail | null>(null);
  const lastTodayRef = useRef<string>("");

  useEffect(() => {
    let active = true;
    const el = calendarRef.current;
    if (!el) return;

    const syncFromElement = () => {
      if (!active || !el.details) return;
      setSelectedInfo({
        iso: el.value,
        weton: el.weton,
        neptu: el.details.neptu,
        neptuDina: el.details.neptuDina,
        neptuPasaran: el.details.neptuPasaran,
        dina: el.details.dina,
        pasaran: el.details.pasaran,
        wuku: el.details.wuku,
        javanese: el.details.javanese,
      });
    };

    const handleDateChange = (event: Event) => {
      const customEvent = event as CustomEvent<CalendarDetail>;
      if (customEvent.detail) {
        setSelectedInfo(customEvent.detail);
      }
    };

    el.addEventListener("date-change", handleDateChange);

    if (typeof customElements !== "undefined") {
      customElements.whenDefined("javanese-calendar").then(() => {
        if (!active) return;
        const today = getTodayISO();
        lastTodayRef.current = today;
        el.value = today;
        el.open = true;
        syncFromElement();
      });
    }

    // Cek pergantian hari secara real-time (misal jika halaman terbuka melewati tengah malam)
    const midnightCheck = window.setInterval(() => {
      const currentToday = getTodayISO();
      if (lastTodayRef.current && currentToday !== lastTodayRef.current) {
        const wasOnPreviousToday = el.value === lastTodayRef.current;
        lastTodayRef.current = currentToday;
        if (wasOnPreviousToday) {
          el.value = currentToday;
          el.open = true;
          syncFromElement();
        }
      }
    }, 30000);

    return () => {
      active = false;
      window.clearInterval(midnightCheck);
      el.removeEventListener("date-change", handleDateChange);
    };
  }, []);

  return (
    <Section
      id="kalender"
      number="06"
      title="Kalender Jawa"
      subtitle="Gregorian & Penanggalan Jawa"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Web Component Kalender Gregorian + Jawa */}
        <div className="lg:col-span-7 flex justify-center lg:justify-start w-full">
          {React.createElement("javanese-calendar", {
            ref: calendarRef,
            id: "kalender-jawa-widget",
            open: true,
            style: {
              width: "100%",
              "--jc-accent": "#1b3d2b",
              "--jc-accent-soft": "#d1fae5",
              "--jc-today": "#a9492a",
            } as React.CSSProperties,
          })}
        </div>

        {/* Kolom Kanan: Ringkasan Detail Tanggal Terpilih & Keterangan */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <div className="border-b border-slate-200 pb-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#1b3d2b] font-bold block">
                Detail Tanggal Terpilih
              </span>
              <h3 className="font-display text-lg font-bold text-slate-800 mt-0.5">
                {selectedInfo
                  ? `${selectedInfo.weton} · ${selectedInfo.javanese.label ?? ""}`
                  : "Memuat tanggal hari ini..."}
              </h3>
            </div>

            {selectedInfo ? (
              <dl className="divide-y divide-slate-200 text-xs font-mono">
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-slate-500 uppercase">Tanggal Masehi</dt>
                  <dd className="font-bold text-slate-800 tabular">{selectedInfo.iso}</dd>
                </div>
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-slate-500 uppercase">Tanggal Jawa</dt>
                  <dd className="font-bold text-[#1b3d2b] text-right">
                    {selectedInfo.javanese.label || "—"}
                  </dd>
                </div>
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-slate-500 uppercase">Weton (Dina + Pasaran)</dt>
                  <dd className="font-bold text-slate-800">{selectedInfo.weton}</dd>
                </div>
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-slate-500 uppercase">Neptu</dt>
                  <dd className="font-bold text-[#a9492a] tabular">
                    {selectedInfo.neptu} ({selectedInfo.neptuDina} + {selectedInfo.neptuPasaran})
                  </dd>
                </div>
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-slate-500 uppercase">Wuku / Warsa</dt>
                  <dd className="font-bold text-slate-800">
                    {selectedInfo.wuku} · {selectedInfo.javanese.warsa || "—"}
                  </dd>
                </div>
              </dl>
            ) : (
              <p className="text-xs font-mono text-slate-500">
                Klik tanggal mana pun pada kalender untuk melihat detail tanggal Jawa, weton, neptu, wuku, dan warsa.
              </p>
            )}
          </div>

          <div className="p-4 bg-emerald-50/70 border-l-4 border-[#1b3d2b] text-xs text-slate-600 leading-relaxed space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#1b3d2b] font-bold block">
              Penanggalan Adat Padukuhan Kangkung A
            </span>
            <p>
              Kalender Gregorian + Jawa digunakan warga untuk menentukan hari
              pasaran (Legi, Pahing, Pon, Wage, Kliwon), jadwal kegiatan adat
              seperti Rasulan, serta perhitungan weton dan wuku.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
