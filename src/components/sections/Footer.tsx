"use client";

import { ArrowUp, ArrowUpRight, Lock } from "lucide-react";
import { BUSINESS_AREAS, NAV_ITEMS, SITE_CONFIG } from "@/data/nys-data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { NysLogo } from "@/components/ui/NysLogo";

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const currentYear = new Date().getFullYear();

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    scrollTo(href, -72);
  };

  return (
    <footer className="border-t border-[#F2F1ED]/10 bg-[#111315] text-[#F2F1ED]">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-12 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="#inicio"
              onClick={(e) => handleAnchor(e, "#inicio")}
              aria-label="NYS — Volver al inicio"
              className="inline-block"
            >
              <NysLogo variant="dark" />
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#92979D]">
              Consultoría inmobiliaria y negocios comerciales en Chile desde{" "}
              {SITE_CONFIG.foundedYear}. {SITE_CONFIG.tagline}
            </p>

            <div className="pt-2">
              <a
                href={SITE_CONFIG.oficinaVirtualUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#F2F1ED]/20 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2F1ED] hover:border-[#CE1156] hover:bg-[#CE1156] transition-colors"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Oficina Virtual</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#CE1156]">
              Navegación
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.href)}
                    className="editorial-underline text-sm text-[#92979D] hover:text-[#F2F1ED] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Areas Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#CE1156]">
              Áreas de Negocio
            </p>
            <ul className="mt-5 space-y-3">
              {BUSINESS_AREAS.map((area) => (
                <li key={area.id}>
                  {area.externalUrl ? (
                    <a
                      href={area.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#92979D] hover:text-[#F2F1ED] transition-colors"
                    >
                      <span>{area.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href="#areas"
                      onClick={(e) => handleAnchor(e, "#areas")}
                      className="editorial-underline text-sm text-[#92979D] hover:text-[#F2F1ED] transition-colors"
                    >
                      {area.title}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#CE1156]">
              Contacto
            </p>
            <address className="mt-5 space-y-3 not-italic text-sm text-[#92979D]">
              <p className="text-[#F2F1ED]">{SITE_CONFIG.contact.address}</p>
              <p>{SITE_CONFIG.contact.city}</p>
              <p className="pt-2">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="editorial-underline text-[#F2F1ED] hover:text-[#CE1156] transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="editorial-underline text-[#F2F1ED] hover:text-[#CE1156] transition-colors"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[#F2F1ED]/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-xs text-[#92979D]">
            <p>
              © {currentYear} {SITE_CONFIG.fullName}. Todos los derechos
              reservados.
            </p>
            <p className="text-[11px] text-[#92979D]/70">
              En asociatividad con IC Ingeniería y Consultoría · Portal
              Residencial:{" "}
              <a
                href={SITE_CONFIG.residencialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#F2F1ED]/25 underline-offset-4 hover:text-[#F2F1ED]"
              >
                nysresidencial.cl
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group inline-flex items-center gap-2 self-start sm:self-auto text-[11px] uppercase tracking-[0.18em] text-[#92979D] hover:text-[#F2F1ED] transition-colors cursor-pointer"
          >
            <span>Volver arriba</span>
            <span className="inline-flex h-8 w-8 items-center justify-center border border-[#F2F1ED]/15 group-hover:border-[#CE1156] group-hover:text-[#CE1156] transition-colors">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
