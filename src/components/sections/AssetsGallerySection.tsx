"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { FEATURED_ASSETS, type FeaturedAsset } from "@/data/nys-data";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface AssetsGallerySectionProps {
  onSelectInquiry: (topic: string) => void;
}

export function AssetsGallerySection({
  onSelectInquiry,
}: AssetsGallerySectionProps) {
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalAssets = FEATURED_ASSETS.length;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    let split: SplitText | null = null;
    const mm = gsap.matchMedia();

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

      // Desktop controlled horizontal ScrollTrigger gallery
      mm.add("(min-width: 1024px)", () => {
        const pinWrap = pinWrapRef.current;
        const track = trackRef.current;
        if (!pinWrap || !track) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - pinWrap.clientWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinWrap,
            pin: true,
            scrub: 0.65,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setProgress(self.progress);
              const idx = Math.min(
                totalAssets - 1,
                Math.round(self.progress * (totalAssets - 1))
              );
              setActiveIndex(idx);
            },
          },
        });

        triggerRef.current = tween.scrollTrigger ?? null;

        return () => {
          triggerRef.current = null;
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });
    }, sectionRef);

    return () => {
      mm.revert();
      split?.revert();
      ctx.revert();
    };
  }, [totalAssets]);

  const navigateToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(totalAssets - 1, nextIndex));
      setActiveIndex(clamped);

      const st = triggerRef.current;
      if (st) {
        const targetScroll =
          st.start + (st.end - st.start) * (clamped / (totalAssets - 1));
        scrollTo(targetScroll);
      }
    },
    [scrollTo, totalAssets]
  );

  const handleAssetInquiry = (asset: FeaturedAsset) => {
    onSelectInquiry(asset.inquiryTopic);
    scrollTo("#contacto", -72);
  };

  return (
    <section
      id="activos"
      ref={sectionRef}
      className="relative bg-[#111315] text-[#F2F1ED] overflow-x-clip"
    >
      {/* Desktop Pinned Container / Mobile Vertical Container */}
      <div
        ref={pinWrapRef}
        className="relative flex flex-col justify-center lg:min-h-screen py-24 sm:py-28 lg:py-20"
      >
        {/* Top Header Bar */}
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2F1ED]/12 pb-5">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#92979D]">
              <span className="text-[#CE1156] font-semibold">03</span>
              <span>Activos Inmobiliarios y Asesorías</span>
            </div>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#92979D]">
              Portafolio Seleccionado
            </span>
          </div>

          <div className="mt-10 flex flex-col gap-6 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
            <h2
              ref={titleRef}
              className="max-w-3xl font-display text-[clamp(2.2rem,4.5vw,4.1rem)] font-light leading-[1.03] tracking-[-0.03em] text-[#F2F1ED]"
            >
              Oportunidades que trascienden.
            </h2>

            {/* Desktop Counter & Navigation Controls */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex items-center gap-4">
                <span className="font-display text-sm tracking-[0.16em] text-[#F2F1ED]">
                  0{activeIndex + 1}
                  <span className="text-[#92979D]"> / 0{totalAssets}</span>
                </span>
                <div
                  className="h-px w-28 bg-[#F2F1ED]/15 overflow-hidden"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-[#CE1156] transition-transform duration-150 origin-left"
                    style={{
                      transform: `scaleX(${Math.max(0.14, progress)})`,
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateToSlide(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Ver activo anterior"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F2F1ED]/20 text-[#F2F1ED] transition-colors hover:border-[#CE1156] hover:bg-[#CE1156] disabled:opacity-30 disabled:hover:border-[#F2F1ED]/20 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSlide(activeIndex + 1)}
                  disabled={activeIndex === totalAssets - 1}
                  aria-label="Ver siguiente activo"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F2F1ED]/20 text-[#F2F1ED] transition-colors hover:border-[#CE1156] hover:bg-[#CE1156] disabled:opacity-30 disabled:hover:border-[#F2F1ED]/20 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Editorial Track on Desktop / Optimized Vertical Stack on Mobile */}
        <div className="mt-12 lg:mt-14 w-full overflow-hidden">
          <div
            ref={trackRef}
            className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 md:grid-cols-2 lg:mx-0 lg:flex lg:max-w-none lg:flex-nowrap lg:gap-10 lg:px-12 xl:px-[max(3rem,calc((100vw-1440px)/2+3rem))] will-change-transform"
          >
            {FEATURED_ASSETS.map((asset) => (
              <article
                key={asset.id}
                className="group flex flex-col justify-between border border-[#F2F1ED]/12 bg-[#16191D] lg:w-[58vw] xl:w-[46vw] lg:max-w-[680px] lg:shrink-0 transition-colors duration-300 hover:border-[#F2F1ED]/28"
              >
                {/* Large-Format Image Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#24282C]">
                  <Image
                    src={asset.image}
                    alt={asset.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111315]/80 via-[#111315]/15 to-transparent"
                  />

                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                    <span className="bg-[#111315]/85 backdrop-blur-sm border border-[#F2F1ED]/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F2F1ED]">
                      {asset.category}
                    </span>
                    <span className="font-display text-xs tracking-[0.2em] text-[#F2F1ED]/85">
                      {asset.index}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-5 flex items-center gap-2 text-xs text-[#F2F1ED]/85">
                    <MapPin
                      className="h-3.5 w-3.5 text-[#CE1156]"
                      aria-hidden="true"
                    />
                    <span>{asset.location}</span>
                  </div>
                </div>

                {/* Editorial Content Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h3 className="font-display text-2xl sm:text-[26px] font-light tracking-[-0.02em] text-[#F2F1ED]">
                      {asset.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#92979D]">
                      {asset.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#F2F1ED]/10 pt-5">
                      {asset.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-xs text-[#F2F1ED]/78"
                        >
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 bg-[#CE1156]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#F2F1ED]/10 pt-5">
                    <button
                      type="button"
                      onClick={() => handleAssetInquiry(asset)}
                      className="group/btn inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#F2F1ED] hover:text-[#CE1156] transition-colors cursor-pointer"
                    >
                      <span>Solicitar antecedentes</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#92979D]">
                      NYS Comercial
                    </span>
                  </div>
                </div>
              </article>
            ))}

            {/* Right trailing spacer on desktop so the last slide settles cleanly */}
            <div className="hidden lg:block lg:w-12 lg:shrink-0" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
