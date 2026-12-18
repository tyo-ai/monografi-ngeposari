"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import LogoNgeposari from "./LogoNgeposari";

const NAV_ITEMS = [
  { label: "Beranda", href: "#top" },
  { label: "Perkenalan", href: "#perkenalan" },
  { label: "Geografi", href: "#geografi" },
  { label: "Pemerintahan", href: "#pemerintahan" },
  { label: "Demografi", href: "#demografi" },
  { label: "Ekonomi", href: "#ekonomi" },
  { label: "Wisata", href: "#wisata" },
  { label: "Kalender Jawa", href: "/kalender" },
];

interface NavbarPortalProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  animateTransition?: boolean;
}

function HamburgerIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export default function NavbarPortal({
  isOpen,
  onToggle,
  onClose,
  animateTransition = true,
}: NavbarPortalProps) {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<string>("top");
  const [pillStyle, setPillStyle] = useState<{ top: number; height: number; ready: boolean }>({
    top: 0,
    height: 40,
    ready: false,
  });
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const isClickScrolling = useRef(false);
  const scrollTimer = useRef<NodeJS.Timeout | null>(null);

  // Update sliding pill position when activeSection changes
  useEffect(() => {
    const activeEl = itemRefs.current[activeSection];
    if (activeEl) {
      setPillStyle({
        top: activeEl.offsetTop,
        height: activeEl.offsetHeight,
        ready: true,
      });
    }
  }, [activeSection, isOpen]);

  // Track active section on manual user scroll using getBoundingClientRect
  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrolling.current) return;

      if (window.scrollY < 220) {
        setActiveSection("top");
        return;
      }

      const sections = NAV_ITEMS.slice(1).map((item) => ({
        id: item.href.replace("#", ""),
        el: document.getElementById(item.href.replace("#", "")),
      }));

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec.el) {
          const rect = sec.el.getBoundingClientRect();
          if (rect.top <= 180) {
            setActiveSection(sec.id);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();

    if (href.startsWith("/")) {
      setActiveSection(href);
      setTimeout(() => {
        router.push(href);
        if (window.innerWidth < 1024) {
          onClose();
        }
      }, 180);
      return;
    }

    const targetId = href === "#top" ? "top" : href.replace("#", "");
    setActiveSection(targetId);

    isClickScrolling.current = true;
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 1000);

    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const targetTop =
          targetEl.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      }
    }

    // Auto-close sidebar on mobile/tablet after clicking a link
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Satu Tombol Garis 3 yang Bergerak Halus Kiri–Kanan bersama Sidebar */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={isOpen ? "Sembunyikan Sidebar" : "Tampilkan Sidebar Navigasi"}
        title={isOpen ? "Tutup Menu (Geser ke Kiri)" : "Buka Menu (Geser ke Kanan)"}
        style={{
          left: isOpen ? "204px" : "12px",
          transition: animateTransition
            ? "left 300ms cubic-bezier(0.4, 0, 0.2, 1), background-color 150ms ease"
            : "none",
        }}
        className="fixed top-2 z-[100] flex items-center justify-center w-10 h-10 rounded-xl bg-[#143121]/95 hover:bg-[#1b3d2b] text-white border border-emerald-400/50 shadow-lg backdrop-blur-md cursor-pointer active:scale-95"
      >
        <span className="pointer-events-none flex items-center justify-center">
          <HamburgerIcon />
        </span>
      </button>

      {/* Backdrop gelap untuk layar kecil saat Sidebar terbuka */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-[1px] lg:hidden transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigasi Kiri */}
      <aside
        aria-label="Navigasi Monografi"
        style={{
          transform: isOpen ? "translateX(0%)" : "translateX(-100%)",
          transition: animateTransition
            ? "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)"
            : "none",
        }}
        className="fixed top-0 left-0 z-[90] h-screen w-64 bg-[#143121] text-white border-r border-emerald-900/70 shadow-2xl flex flex-col justify-between"
      >
        <div>
          {/* Header Sidebar (ruang kanan disediakan untuk tombol garis 3) */}
          <div className="flex items-center min-h-14 pl-4 pr-14 py-2 bg-[#0f2619] border-b border-emerald-900/80">
            <div className="flex items-center gap-2.5 min-w-0">
              <LogoNgeposari size={28} className="shrink-0" />
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-300 block leading-tight">
                  Padukuhan
                </span>
                <span className="font-display text-sm font-bold text-white truncate block leading-tight">
                  Kangkung A
                </span>
              </div>
            </div>
          </div>

          {/* Daftar Menu Navigasi */}
          <nav className="p-3 overflow-y-auto max-h-[calc(100vh-130px)]">
            <div className="px-2.5 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300/80">
              Daftar Isi
            </div>
            <div className="relative space-y-1">
              {/* Indikator Pill Aktif yang Bergeser Halus */}
              {pillStyle.ready && (
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 rounded-xl bg-emerald-700 border border-emerald-400/80 shadow-sm transition-all duration-300 ease-out pointer-events-none"
                  style={{
                    transform: `translateY(${pillStyle.top}px)`,
                    height: `${pillStyle.height}px`,
                  }}
                />
              )}

              {NAV_ITEMS.map((item) => {
                const itemId = item.href.replace("#", "");
                const isActive = activeSection === itemId;

                return (
                  <a
                    key={item.href}
                    ref={(el) => {
                      itemRefs.current[itemId] = el;
                    }}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative z-10 flex items-center px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-emerald-100/85 hover:text-white hover:bg-white/10 hover:translate-x-1"
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Footer Info Sidebar */}
        <div className="px-4 py-3 border-t border-emerald-900/70 bg-[#0f2619]/70 font-mono text-[11px] text-emerald-200/80 space-y-0.5">
          <div className="font-semibold text-emerald-100">Padukuhan Kangkung A</div>
          <div>Ngeposari · Semanu · 55893</div>
        </div>
      </aside>
    </>
  );
}
