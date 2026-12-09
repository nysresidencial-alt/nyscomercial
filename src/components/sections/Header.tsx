"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Lock, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/nys-data";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { NysLogo } from "@/components/ui/NysLogo";

type SurfaceTheme = "dark" | "light";

const SECTION_THEMES: Record<string, SurfaceTheme> = {
  inicio: "dark",
  trayectoria: "light",
  areas: "light",
  activos: "dark",
  clientes: "dark",
  contacto: "light",
};

export function Header() {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [surface, setSurface] = useState<SurfaceTheme>("dark");
  const [activeSection, setActiveSection] = useState<string>("inicio");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [virtualOfficeOpen, setVirtualOfficeOpen] = useState(false);

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 40);

    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

    const sectionIds = Object.keys(SECTION_THEMES);
    const probeY = y + 96;

    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const id = sectionIds[i];
      const el = document.getElementById(id);
      if (el && el.offsetTop <= probeY) {
        setActiveSection(id);
        setSurface(SECTION_THEMES[id]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [handleScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setVirtualOfficeOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      mobileMenuOpen || virtualOfficeOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, virtualOfficeOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollTo(href, -72);
  };

  const isLight = scrolled && surface === "light";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
          !scrolled && "bg-transparent py-5 sm:py-6 text-[#F2F1ED]",
          scrolled &&
            !isLight &&
            "bg-[#111315]/90 backdrop-blur-md py-3.5 text-[#F2F1ED] border-b border-[#F2F1ED]/10",
          isLight &&
            "bg-[#F2F1ED]/92 backdrop-blur-md py-3.5 text-[#111315] border-b border-[#111315]/10"
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 lg:gap-6 px-5 sm:px-8 lg:px-8 xl:px-12">
          <a
            href="#inicio"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
              handleNavClick(e, "#inicio")
            }
            aria-label="NYS — Ir al inicio"
            className="shrink-0 focus-visible:outline-[#CE1156]"
          >
            <NysLogo variant={isLight ? "light" : "dark"} compact={scrolled} />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-5 xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    handleNavClick(e, item.href)
                  }
                  data-active={isActive}
                  className={cn(
                    "editorial-underline relative whitespace-nowrap text-[12px] xl:text-[13px] font-medium tracking-[0.03em] xl:tracking-[0.04em] transition-colors duration-300",
                    isLight
                      ? isActive
                        ? "text-[#111315]"
                        : "text-[#111315]/70 hover:text-[#111315]"
                      : isActive
                        ? "text-[#F2F1ED]"
                        : "text-[#F2F1ED]/72 hover:text-[#F2F1ED]"
                  )}
                >
                  {isActive && (
                    <span
                      className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#CE1156] align-middle"
                      aria-hidden="true"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setVirtualOfficeOpen(true)}
              className={cn(
                "hidden sm:inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-3.5 xl:px-4 py-2 text-[11px] xl:text-[12px] font-medium uppercase tracking-[0.11em] xl:tracking-[0.12em] transition-all duration-300 cursor-pointer border",
                isLight
                  ? "border-[#111315]/25 text-[#111315] hover:border-[#CE1156] hover:bg-[#CE1156] hover:text-[#F2F1ED]"
                  : "border-[#F2F1ED]/25 text-[#F2F1ED] hover:border-[#CE1156] hover:bg-[#CE1156] hover:text-[#F2F1ED]"
              )}
            >
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Oficina Virtual</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
              }
              className={cn(
                "inline-flex lg:hidden h-10 w-10 items-center justify-center border transition-colors duration-300 cursor-pointer",
                isLight
                  ? "border-[#111315]/20 text-[#111315] hover:border-[#111315]"
                  : "border-[#F2F1ED]/20 text-[#F2F1ED] hover:border-[#F2F1ED]"
              )}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Hairline scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-[#CE1156] transition-opacity duration-300"
          style={{
            width: `${scrollProgress * 100}%`,
            opacity: scrolled ? 1 : 0,
          }}
        />
      </header>

      {/* Mobile full-screen architectural drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#111315] px-6 pt-28 pb-10 text-[#F2F1ED] lg:hidden"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    handleNavClick(e, item.href)
                  }
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 * idx,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-baseline justify-between border-b border-[#F2F1ED]/12 py-5"
                >
                  <span className="font-display text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[#F2F1ED] group-hover:text-[#CE1156] transition-colors">
                    {item.label}
                  </span>
                  <span className="text-xs tracking-[0.14em] text-[#92979D]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-5 pt-8">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setVirtualOfficeOpen(true);
                }}
                className="flex w-full items-center justify-between border border-[#F2F1ED]/25 px-5 py-4 text-left text-xs font-medium uppercase tracking-[0.14em] text-[#F2F1ED] hover:border-[#CE1156] hover:bg-[#CE1156] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  Acceso Oficina Virtual
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#92979D]">
                <span>{SITE_CONFIG.contact.email}</span>
                <span>{SITE_CONFIG.contact.phone}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Oficina Virtual modal — preserves existing external system https://archivos.nys.cl */}
      <AnimatePresence>
        {virtualOfficeOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="oficina-virtual-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setVirtualOfficeOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#111315]/80 backdrop-blur-sm p-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e: React.MouseEvent<HTMLDivElement>) =>
                e.stopPropagation()
              }
              className="relative w-full max-w-lg border border-[#F2F1ED]/15 bg-[#111315] p-8 sm:p-10 text-[#F2F1ED]"
            >
              <button
                type="button"
                onClick={() => setVirtualOfficeOpen(false)}
                aria-label="Cerrar ventana de Oficina Virtual"
                className="absolute top-6 right-6 inline-flex h-9 w-9 items-center justify-center border border-[#F2F1ED]/15 text-[#92979D] hover:border-[#F2F1ED]/40 hover:text-[#F2F1ED] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#92979D]">
                <span className="h-px w-6 bg-[#CE1156]" aria-hidden="true" />
                <span>Plataforma de Clientes</span>
              </div>

              <h2
                id="oficina-virtual-title"
                className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F2F1ED]"
              >
                Oficina Virtual NYS
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#92979D]">
                {SITE_CONFIG.oficinaVirtualDescription}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border-t border-[#F2F1ED]/10 pt-6">
                <a
                  href={SITE_CONFIG.oficinaVirtualUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#CE1156] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F2F1ED] hover:bg-[#E50046] transition-colors"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ingresar a archivos.nys.cl</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setVirtualOfficeOpen(false)}
                  className="inline-flex items-center justify-center border border-[#F2F1ED]/15 px-5 py-3.5 text-xs uppercase tracking-[0.14em] text-[#92979D] hover:border-[#F2F1ED]/40 hover:text-[#F2F1ED] transition-colors cursor-pointer"
                >
                  Volver al sitio
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
