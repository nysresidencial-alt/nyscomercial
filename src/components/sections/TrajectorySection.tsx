"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { getYearsOfExperience } from "@/lib/utils";
import { SITE_CONFIG } from "@/data/nys-data";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function TrajectorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  const yearsOfExperience = getYearsOfExperience(SITE_CONFIG.foundedYear);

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
            start: "top 84%",
            once: true,
          },
        });
      }

      gsap.from(".trajectory-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });

      // Masked architectural image reveal + subtle scroll parallax
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(14% 0% 0% 0%)", opacity: 0.6 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      if (imageInnerRef.current && imageWrapRef.current) {
        gsap.fromTo(
          imageInnerRef.current,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // One-shot animated counters for verifiable metrics
      if (metricsRef.current) {
        const counters =
          metricsRef.current.querySelectorAll<HTMLElement>("[data-counter]");

        counters.forEach((el) => {
          const target = Number(el.dataset.counter || "0");
          const prefix = el.dataset.prefix || "";
          const suffix = el.dataset.suffix || "";
          const padTwo = el.dataset.pad === "true";
          const counterObj = { val: 0 };

          gsap.to(counterObj, {
            val: target,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: metricsRef.current,
              start: "top 85%",
              once: true,
            },
            onUpdate: () => {
              const rounded = Math.round(counterObj.val);
              const formatted =
                padTwo && rounded < 10 ? `0${rounded}` : `${rounded}`;
              el.textContent = `${prefix}${formatted}${suffix}`;
            },
          });
        });
      }
    }, sectionRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="trayectoria"
      ref={sectionRef}
      className="relative bg-[#F2F1ED] text-[#111315] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header Meta */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111315]/12 pb-5">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#62676E]">
            <span className="text-[#CE1156] font-semibold">01</span>
            <span>Nuestra Trayectoria</span>
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#62676E]">
            Fundada en {SITE_CONFIG.foundedYear} — Chile
          </span>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <h2
              ref={titleRef}
              className="font-display text-[clamp(2.25rem,4.8vw,4.4rem)] font-light leading-[1.03] tracking-[-0.03em] text-[#111315]"
            >
              Experiencia que genera valor.
            </h2>

            <div className="trajectory-reveal mt-10 max-w-2xl space-y-6 text-base sm:text-[17px] leading-[1.75] text-[#24282C]">
              <p>
                Desde 1999,{" "}
                <strong className="font-semibold text-[#111315]">
                  NYS — Negocios y Soluciones Inmobiliarias
                </strong>{" "}
                entrega un servicio integral de bienes raíces orientado a
                locaciones comerciales, compraventa de activos inmobiliarios,
                búsqueda de terrenos y estructuración de operaciones de alto
                estándar en todo el país.
              </p>
              <p className="text-[#4B5056]">
                A través de nuestra empresa relacionada{" "}
                <strong className="font-medium text-[#111315]">
                  IC Ingeniería y Consultoría
                </strong>
                , integrada por arquitectos, ingenieros y constructores que
                trabajan en conjunto con nuestra área comercial, analizamos cada
                requerimiento desde una perspectiva técnica, normativa y
                financiera, asumiendo los objetivos de nuestros clientes como
                propios.
              </p>
            </div>

            {/* Institutional Backing & Alliance Strip */}
            <div className="trajectory-reveal mt-12 border-t border-[#111315]/12 pt-8">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#CE1156]">
                    Dirección y Respaldo
                  </p>
                  <p className="mt-2.5 font-display text-lg font-medium text-[#111315]">
                    José Manuel Retamal Bustos
                  </p>
                  <p className="mt-1 text-sm text-[#62676E]">
                    Gerente General &amp; Socio Fundador · MBA Ingeniero Civil
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#111315]/12 bg-white p-1.5">
                    <Image
                      src="/images/brand/logo-ic.png"
                      alt="Logotipo IC Ingeniería y Consultoría"
                      width={44}
                      height={44}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#62676E]">
                      Empresa Relacionada
                    </p>
                    <p className="mt-1.5 font-display text-base font-medium text-[#111315]">
                      IC Ingeniería y Consultoría
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#62676E]">
                      Arquitectura, ingeniería, estudios de cabida, evaluación
                      financiera y asesoría legal junto a alianzas tributarias y
                      de arquitectura.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Photography Column */}
          <div className="lg:col-span-5">
            <div
              ref={imageWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#24282C]"
            >
              <div
                ref={imageInnerRef}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src="/images/editorial/trajectory-atrium.jpg"
                  alt="Atrio arquitectónico contemporáneo en piedra travertino, acero y cristal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.15em] text-[#62676E]">
              <span>Visión arquitectónica &amp; rigor técnico</span>
              <span className="text-[#111315] font-medium">Desde 1999</span>
            </div>
          </div>
        </div>

        {/* Verifiable Indicators & One-Shot Counters */}
        <div
          ref={metricsRef}
          className="mt-20 lg:mt-28 grid grid-cols-1 gap-px bg-[#111315]/12 border-y border-[#111315]/12 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="bg-[#F2F1ED] py-8 pr-6 sm:px-6 lg:first:pl-0">
            <p
              data-counter={yearsOfExperience}
              data-prefix="+"
              className="font-display text-4xl sm:text-5xl font-light tracking-[-0.03em] text-[#111315]"
            >
              +{yearsOfExperience}
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[#CE1156]">
              Años de trayectoria
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#62676E]">
              Actividad consultora e inmobiliaria ininterrumpida desde{" "}
              {SITE_CONFIG.foundedYear}.
            </p>
          </div>

          <div className="bg-[#F2F1ED] py-8 sm:px-6">
            <p
              data-counter="50"
              data-prefix="+"
              className="font-display text-4xl sm:text-5xl font-light tracking-[-0.03em] text-[#111315]"
            >
              +50
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[#CE1156]">
              Asesorías ejecutadas
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#62676E]">
              Evaluaciones inmobiliarias, financieras y corporativas de alta
              complejidad.
            </p>
          </div>

          <div className="bg-[#F2F1ED] py-8 sm:px-6">
            <p className="font-display text-4xl sm:text-5xl font-light tracking-[-0.03em] text-[#111315]">
              50–2.000
              <span className="ml-1 text-xl font-normal text-[#62676E]">m²</span>
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[#CE1156]">
              Locaciones para retail
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#62676E]">
              Búsqueda en las principales calles comerciales con red nacional de
              aliados.
            </p>
          </div>

          <div className="bg-[#F2F1ED] py-8 sm:px-6 lg:last:pr-0">
            <p
              data-counter="6"
              data-pad="true"
              className="font-display text-4xl sm:text-5xl font-light tracking-[-0.03em] text-[#111315]"
            >
              06
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[#CE1156]">
              Áreas de negocio
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#62676E]">
              Cobertura comercial, terrenos, retail, arriendos, consultoría y
              división residencial.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
