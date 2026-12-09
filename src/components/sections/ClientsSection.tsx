"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Pause, Play } from "lucide-react";
import { ADVISORY_HIGHLIGHTS, CLIENTS } from "@/data/nys-data";

gsap.registerPlugin(ScrollTrigger);

export function ClientsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".clients-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Duplicate list for seamless infinite marquee track
  const marqueeClients = [...CLIENTS, ...CLIENTS];

  return (
    <section
      id="clientes"
      ref={sectionRef}
      className="relative border-t border-[#F2F1ED]/10 bg-[#181B1F] text-[#F2F1ED] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2F1ED]/12 pb-5">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#92979D]">
            <span className="text-[#CE1156] font-semibold">04</span>
            <span>Clientes y Relaciones Comerciales</span>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            className="inline-flex items-center gap-2 border border-[#F2F1ED]/15 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#92979D] hover:border-[#F2F1ED]/40 hover:text-[#F2F1ED] transition-colors cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Reanudar carrusel</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pausar carrusel</span>
              </>
            )}
          </button>
        </div>

        <div className="clients-reveal mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.06] tracking-[-0.03em] text-[#F2F1ED]">
              Confianza construida junto a instituciones y marcas líderes.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#92979D]">
              Desde nuestra fundación en 1999, junto a nuestra consultora IC,
              hemos evaluado y asesorado la venta de terrenos inmobiliarios y
              gestionado locaciones comerciales a lo largo de Chile.
            </p>
          </div>
        </div>
      </div>

      {/* Continuous, Pausable Logo Marquee — Real NYS Clients Only */}
      <div
        className="marquee-wrapper relative mt-14 overflow-hidden border-y border-[#F2F1ED]/10 bg-[#111315]/60 py-10"
        aria-label="Logotipos de clientes de NYS"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-[#181B1F] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-[#181B1F] to-transparent"
        />

        <div
          className="animate-nys-marquee gap-5 px-5"
          data-paused={paused}
        >
          {marqueeClients.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              aria-hidden={idx >= CLIENTS.length}
              className="group flex w-[230px] sm:w-[260px] shrink-0 flex-col justify-between border border-[#F2F1ED]/10 bg-[#1C2025] p-5 transition-colors duration-300 hover:border-[#F2F1ED]/30"
            >
              <div className="flex h-20 items-center justify-center bg-[#F2F1ED] p-3">
                <Image
                  src={client.logo}
                  alt={`Logotipo de ${client.name}`}
                  width={150}
                  height={64}
                  loading="eager"
                  className="max-h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <p className="font-display text-sm font-medium text-[#F2F1ED] truncate">
                  {client.name}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#92979D] line-clamp-1">
                  {client.operation}
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#CE1156]">
                  {client.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Register of Verified Advisory Mandates */}
      <div className="mx-auto mt-16 max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="clients-reveal flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#CE1156]">
              Respaldo IC Ingeniería y Consultoría
            </p>
            <h3 className="mt-2 font-display text-xl font-light text-[#F2F1ED]">
              Asesorías corporativas seleccionadas
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#92979D]">
              Más de 50 asesorías integrales en ámbitos inmobiliarios,
              financieros y estratégicos desarrolladas en asociatividad.
            </p>
          </div>

          <ul className="grid flex-1 max-w-4xl grid-cols-1 gap-x-8 gap-y-0 border-t border-[#F2F1ED]/12 sm:grid-cols-2">
            {ADVISORY_HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-center justify-between border-b border-[#F2F1ED]/10 py-3.5 text-xs sm:text-[13px] text-[#F2F1ED]/80"
              >
                <span>{item}</span>
                <span
                  className="h-1 w-1 shrink-0 bg-[#CE1156]/80"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
