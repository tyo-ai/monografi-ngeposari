"use client";

import { useState, useEffect } from "react";
import { LightboxProvider } from "@/components/LightboxContext";
import SplashScreen, { hasSplashBeenSeen } from "@/components/SplashScreen";
import HeaderPortal from "@/components/HeaderPortal";
import NavbarPortal from "@/components/NavbarPortal";
import StatCardsPortal from "@/components/StatCardsPortal";
import Perkenalan from "@/components/Perkenalan";
import Geografi from "@/components/Geografi";
import Pemerintahan from "@/components/Pemerintahan";
import Demografi from "@/components/Demografi";
import Ekonomi from "@/components/Ekonomi";
import Wisata from "@/components/Wisata";
import InformasiWilayahPortal from "@/components/InformasiWilayahPortal";
import FooterPortal from "@/components/FooterPortal";

// Simpan preferensi sidebar di client selama sesi navigasi agar saat kembali dari /kalender tidak berubah/keluar mendadak
let savedDesktopSidebarOpen: boolean | null = null;

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 1024) return false;
      return savedDesktopSidebarOpen ?? true;
    }
    return false;
  });
  const [sidebarTransitionReady, setSidebarTransitionReady] = useState(false);
  const [returningFromNav] = useState(() => hasSplashBeenSeen());
  const [pageReady, setPageReady] = useState(() => !hasSplashBeenSeen());

  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    } else {
      setIsSidebarOpen(savedDesktopSidebarOpen ?? true);
    }

    const raf = window.requestAnimationFrame(() => {
      setSidebarTransitionReady(true);
      if (returningFromNav) {
        setPageReady(true);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [returningFromNav]);

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const next = !prev;
      if (typeof window !== "undefined" && window.innerWidth >= 1024) {
        savedDesktopSidebarOpen = next;
      }
      return next;
    });
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      savedDesktopSidebarOpen = false;
    }
  };

  return (
    <LightboxProvider>
      <SplashScreen />
      <div
        id="top"
        style={
          returningFromNav
            ? { transition: "opacity 280ms cubic-bezier(0.22, 1, 0.36, 1)" }
            : undefined
        }
        className={`min-h-screen bg-slate-100 text-slate-800 flex font-sans ${
          pageReady ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Sidebar Navigasi Kiri dengan Tombol Garis 3 */}
        <NavbarPortal
          isOpen={isSidebarOpen}
          onToggle={handleToggleSidebar}
          onClose={handleCloseSidebar}
          animateTransition={sidebarTransitionReady}
        />

        {/* Konten Halaman Utama (Bergeser rapi saat sidebar dibuka/ditutup di desktop) */}
        <div
          style={{
            transition: sidebarTransitionReady
              ? "padding-left 300ms cubic-bezier(0.4, 0, 0.2, 1)"
              : "none",
          }}
          className={`flex-1 min-w-0 flex flex-col ${
            isSidebarOpen ? "lg:pl-64" : "lg:pl-0"
          }`}
        >
          {/* 1. Header Portal Desa (Banner & Galeri Foto Mini) */}
          <HeaderPortal isSidebarOpen={isSidebarOpen} />

          {/* 2. Konten Utama Monografi */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            {/* 4 Widget Statistik Utama */}
            <StatCardsPortal />

            {/* Section 00: Perkenalan */}
            <Perkenalan />

            {/* Section 01: Geografi & Wilayah */}
            <Geografi />

            {/* Section 02: Pemerintahan & Padukuhan */}
            <Pemerintahan />

            {/* Section 03: Demografi Penduduk */}
            <Demografi />

            {/* Section 04: Sentra Ekonomi */}
            <Ekonomi />

            {/* Section 05: Ruang Alam & Budaya */}
            <Wisata />

            {/* Layanan & Warta Wilayah */}
            <InformasiWilayahPortal />
          </main>

          {/* 3. Footer Portal Kalurahan */}
          <FooterPortal />
        </div>
      </div>
    </LightboxProvider>
  );
}
