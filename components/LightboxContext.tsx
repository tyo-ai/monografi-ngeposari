"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import PhotoLightbox, { GalleryPhoto } from "./PhotoLightbox";

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: "/images/kangkung-a.jpg",
    alt: "Gapura Masuk Padukuhan Kangkung A",
    title: "Gerbang Masuk Padukuhan Kangkung A",
    plate: "Pl. 00",
    desc: "Gerbang identitas batas wilayah Padukuhan Kangkung A, Kalurahan Ngeposari, Kapanewon Semanu (Jl. Nasional III / Jl. Wonosari–Semanu), seluas 16,75 km² (1.675 hektare).",
  },
  {
    src: "/images/peta-ngeposari.jpg",
    alt: "Peta Wilayah Padukuhan Kangkung A & Kalurahan Ngeposari Skala 1:18.000",
    title: "Peta Batas Administrasi Padukuhan Kangkung A & Ngeposari",
    plate: "Pl. 01",
    desc: "Peta kartografi wilayah Padukuhan Kangkung A dan Kalurahan Ngeposari skala 1:18.000 dengan titik koordinat pusat 8°0'3\"S 110°40'6\"E (-8.0008, 110.6683) di Balai Padukuhan Kangkung A (2M29+X8F).",
  },
  {
    src: "/images/kantor-kalurahan.jpg",
    alt: "Papan Nama Resmi Kalurahan Ngeposari",
    title: "Plang Nama Resmi Kalurahan Ngeposari · Kapanewon Semanu",
    plate: "Pl. 02",
    desc: "Kalurahan induk bagi Padukuhan Kangkung A di Koridor Jl. Nasional III (Jl. Wonosari–Semanu), Gunungkidul, Daerah Istimewa Yogyakarta 55893.",
  },
  {
    src: "/images/demografi-petani.jpg",
    alt: "Warga Padukuhan Kangkung A",
    title: "Kehidupan Warga Petani Padukuhan Kangkung A",
    plate: "Pl. 03",
    desc: "Potret warga Padukuhan Kangkung A (± 432 jiwa · 144 KK) yang sebagian besar bermata pencaharian petani lahan kering dan peternak.",
  },
  {
    src: "/images/kerajinan-batu.jpg",
    alt: "Sentra Batu Alam",
    title: "Sentra Pemahatan Batu Alam · Padukuhan Mojo",
    plate: "Pl. 04",
    desc: "Pengrajin memahat batu paras putih menjadi relief arsitektur dan ornamen dinding.",
  },
  {
    src: "/images/goa-karst.jpg",
    alt: "Goa Karst Semanu",
    title: "Lorong Goa Karst Bawah Tanah & Mata Air Alami",
    plate: "Pl. 05",
    desc: "Karakteristik perbukitan karst dengan lorong goa alam serta mata air Kali Ngereneng.",
  },
  {
    src: "/images/upacara-rasulan.jpg",
    alt: "Tradisi Rasulan",
    title: "Kirab Gunungan Hasil Bumi Tradisi Rasulan",
    plate: "Pl. 06",
    desc: "Warga berpakaian adat Jawa mengarak gunungan hasil bumi dalam prosesi bersih desa tahunan.",
  },
];

interface LightboxContextType {
  openLightbox: (index: number) => void;
  closeLightbox: () => void;
  currentIndex: number | null;
}

const LightboxContext = createContext<LightboxContextType>({
  openLightbox: () => {},
  closeLightbox: () => {},
  currentIndex: null,
});

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setCurrentIndex(null);
  };

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox, currentIndex }}>
      {children}
      <PhotoLightbox
        photos={GALLERY_PHOTOS}
        currentIndex={currentIndex}
        onClose={closeLightbox}
        onSelectIndex={(idx) => setCurrentIndex(idx)}
      />
    </LightboxContext.Provider>
  );
}

export function useLightbox() {
  return useContext(LightboxContext);
}

