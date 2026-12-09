"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { BUSINESS_AREAS, type BusinessArea } from "@/data/nys-data";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface BusinessAreasSectionProps {
  onSelectInquiry: (topic: string) => void;
}

export function BusinessAreasSection({
  onSelectInquiry,
}: BusinessAreasSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [activeId, setActiveId] = useState<string>(BUSINESS_AREAS[0].id);

  const activeArea: BusinessArea =
    BUSINESS_AREAS.find((a) => a.id === activeId) ?? BUSINESS_AREAS[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      if (titleRef.current) {
        split = new SplitText(titleRef.current, {
          type: "lines",
          mask: "lines",
        });

        gsap.from(split.lines, {
          yPercent: 105,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }

      gsap.from(".business-area-row", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".business-areas-list",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  const handleInquiry = (area: BusinessArea) => {
    onSelectInquiry(area.title);
    scrollTo("#contacto", -72);
  };

  return (
    <section
      id="areas"
      ref={sectionRef}
      className="relative bg-[#F2F1ED] text-[#111315] pt-8 pb-24 sm:pb-32 lg:pb-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111315]/12 pb-5">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#62676E]">
            <span className="text-[#CE1156] font-semibold">02</span>
            <span>Áreas de Negocio</span>
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#62676E]">
            Servicio Integral Inmobiliario
          </span>
        </div>

        <div className="mt-12 flex flex-col gap-6 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
          <h2
            ref={titleRef}
            className="max-w-3xl font-display text-[clamp(2.1rem,4.3vw,3.9rem)] font-light leading-[1.04] tracking-[-0.03em] text-[#111315]"
          >
            Soluciones estratégicas para cada etapa del negocio inmobiliario.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-[#62676E]">
            Seleccione cada especialidad para conocer nuestro enfoque técnico,
            alcance operativo y asesoría comercial.
          </p>
        </div>

        {/* Editorial Split Interactive Showcase */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left: Numbered Interactive Editorial Index */}
          <div className="business-areas-list lg:col-span-7 border-t border-[#111315]/15">
            {BUSINESS_AREAS.map((area) => {
              const isActive = area.id === activeId;
              const panelId = `area-panel-${area.id}`;

              return (
                <div
                  key={area.id}
                  className={cn(
                    "business-area-row border-b border-[#111315]/15 transition-colors duration-300",
                    isActive ? "bg-[#E8E6E0]/60" : "hover:bg-[#E8E6E0]/30"
                  )}
                  onMouseEnter={() => setActiveId(area.id)}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActiveId(area.id)}
                    onFocus={() => setActiveId(area.id)}
                    className="group flex w-full items-center justify-between gap-4 px-3 py-6 sm:px-5 sm:py-7 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span
                        className={cn(
                          "font-display text-xs sm:text-sm font-medium tracking-[0.14em] transition-colors duration-300",
                          isActive ? "text-[#CE1156]" : "text-[#92979D]"
                        )}
                      >
                        {area.number}
                      </span>
                      <div>
                        <h3
                          className={cn(
                            "font-display text-xl sm:text-2xl lg:text-[28px] font-light tracking-[-0.02em] transition-all duration-300",
                            isActive
                              ? "text-[#111315] translate-x-1"
                              : "text-[#24282C] group-hover:text-[#111315] group-hover:translate-x-1"
                          )}
                        >
                          {area.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#62676E]">
                          {area.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300",
                        isActive
                          ? "border-[#CE1156] bg-[#CE1156] text-[#F2F1ED]"
                          : "border-[#111315]/15 text-[#111315]/60 group-hover:border-[#111315]/40 group-hover:text-[#111315]"
                      )}
                      aria-hidden="true"
                    >
                      <ArrowUpRight
                        className={cn(
                          "h-4 w-4 transition-transform duration-300",
                          isActive && "rotate-45"
                        )}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-3 pb-7 sm:px-5 sm:pl-16 sm:pr-8">
                          {/* Inline image for mobile & tablet where sticky desktop stage is hidden */}
                          <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden bg-[#24282C] lg:hidden">
                            <Image
                              src={area.image}
                              alt={area.imageAlt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover"
                            />
                          </div>

                          <p className="text-sm sm:text-[15px] leading-relaxed text-[#24282C]">
                            {area.description}
                          </p>

                          <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {area.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug text-[#4B5056]"
                              >
                                <span
                                  className="mt-1.5 h-1 w-1 shrink-0 bg-[#CE1156]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-6 pt-2">
                            {area.externalUrl ? (
                              <a
                                href={area.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/cta inline-flex items-center gap-2.5 border-b border-[#111315] pb-1 text-xs font-medium uppercase tracking-[0.15em] text-[#111315] hover:border-[#CE1156] hover:text-[#CE1156] transition-colors"
                              >
                                <span>{area.ctaLabel}</span>
                                <ExternalLink
                                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleInquiry(area)}
                                className="group/cta inline-flex items-center gap-2.5 border-b border-[#111315] pb-1 text-xs font-medium uppercase tracking-[0.15em] text-[#111315] hover:border-[#CE1156] hover:text-[#CE1156] transition-colors cursor-pointer"
                              >
                                <span>{area.ctaLabel}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Large-Format Architectural Photography Stage (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#111315]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeArea.id}
                  initial={{
                    opacity: 0,
                    scale: 1.07,
                    clipPath: "inset(6% 0% 0% 0%)",
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    clipPath: "inset(0% 0% 0% 0%)",
                  }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeArea.image}
                    alt={activeArea.imageAlt}
                    fill
                    sizes="42vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111315]/75 via-transparent to-transparent"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Editorial Overlay Metadata */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-7 text-[#F2F1ED]">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#F2F1ED]/75">
                  <span>Área {activeArea.number} / 06</span>
                  <span className="h-px w-10 bg-[#CE1156]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-2xl font-light tracking-[-0.02em]">
                  {activeArea.title}
                </p>
                <p className="mt-1 text-xs text-[#F2F1ED]/75">
                  {activeArea.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
