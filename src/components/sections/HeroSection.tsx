"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/nys-data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticWrap } from "@/components/ui/MagneticWrap";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const footerMetaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      // Subtle cinematic settle on hero architectural photography
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.09 },
          {
            scale: 1.02,
            duration: 1.6,
            ease: "power2.out",
          }
        );

        gsap.to(bgRef.current, {
          yPercent: 14,
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      if (eyebrowRef.current) {
        tl.from(eyebrowRef.current, {
          y: 16,
          opacity: 0,
          duration: 0.65,
        });
      }

      if (titleRef.current) {
        split = new SplitText(titleRef.current, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
        });

        tl.from(
          split.lines,
          {
            yPercent: 105,
            duration: 0.85,
            stagger: 0.09,
          },
          "-=0.45"
        );
      }

      if (subtitleRef.current) {
        tl.from(
          subtitleRef.current,
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
          },
          "-=0.45"
        );
      }

      if (actionsRef.current) {
        tl.from(
          actionsRef.current,
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.42"
        );
      }

      if (footerMetaRef.current) {
        tl.from(
          footerMetaRef.current,
          {
            opacity: 0,
            y: 12,
            duration: 0.6,
          },
          "-=0.35"
        );
      }
    }, sectionRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#111315] text-[#F2F1ED]"
    >
      {/* Architectural backdrop with parallax */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/editorial/hero-architecture.jpg"
          alt="Arquitectura corporativa contemporánea de cristal y hormigón al anochecer"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* High-contrast neutral obsidian editorial scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#111315]/78 via-[#111315]/58 to-[#111315]/94"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111315]/82 via-[#111315]/35 to-transparent"
        />
      </div>

      {/* Architectural vertical structural hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
      >
        <div className="h-full w-full border-x border-[#F2F1ED]/[0.06]" />
      </div>

      {/* Spacer for fixed header */}
      <div className="h-24 sm:h-28" aria-hidden="true" />

      {/* Main Hero Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <div
            ref={eyebrowRef}
            className="mb-7 flex items-center gap-3.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#F2F1ED]/80"
          >
            <span className="h-px w-8 bg-[#CE1156]" aria-hidden="true" />
            <span>CONSULTORÍA INMOBILIARIA — DESDE 1999</span>
          </div>

          <h1
            ref={titleRef}
            className="font-display text-[clamp(2.55rem,6.4vw,5.75rem)] font-light leading-[1.01] tracking-[-0.035em] text-[#F2F1ED]"
          >
            Transformamos espacios en oportunidades.
          </h1>

          <p
            ref={subtitleRef}
            className="mt-7 max-w-xl text-base sm:text-lg lg:text-xl font-light leading-relaxed text-[#F2F1ED]/78"
          >
            Negocios, estrategia y soluciones inmobiliarias.
          </p>

          <div
            ref={actionsRef}
            className="mt-10 flex flex-wrap items-center gap-5 sm:gap-7"
          >
            <MagneticWrap>
              <a
                href="#areas"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#areas", -72);
                }}
                className="group inline-flex items-center gap-3.5 border border-[#F2F1ED]/30 bg-[#F2F1ED] px-7 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#111315] transition-all duration-300 hover:border-[#CE1156] hover:bg-[#CE1156] hover:text-[#F2F1ED]"
              >
                <span>Explorar nuestros servicios</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </MagneticWrap>

            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contacto", -72);
              }}
              className="editorial-underline py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#F2F1ED]/80 hover:text-[#F2F1ED] transition-colors"
            >
              Contactar a un consultor
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Metadata Bar */}
      <div
        ref={footerMetaRef}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-8 sm:px-8 sm:pb-10 lg:px-12"
      >
        <div className="flex flex-col gap-4 border-t border-[#F2F1ED]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-[#92979D]">
            <span>Talca · Santiago · Cobertura Nacional</span>
            <span className="hidden md:inline text-[#F2F1ED]/20" aria-hidden="true">
              /
            </span>
            <span className="hidden md:inline text-[#F2F1ED]/65">
              {SITE_CONFIG.tagline}
            </span>
          </div>

          <a
            href="#trayectoria"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#trayectoria", -72);
            }}
            className="group inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-[#F2F1ED]/75 hover:text-[#F2F1ED] transition-colors self-start sm:self-auto"
          >
            <span>Nuestra trayectoria</span>
            <span className="inline-flex h-7 w-7 items-center justify-center border border-[#F2F1ED]/20 group-hover:border-[#CE1156] group-hover:text-[#CE1156] transition-colors">
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
