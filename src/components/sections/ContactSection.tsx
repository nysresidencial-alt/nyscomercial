"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BUSINESS_AREAS, SITE_CONFIG } from "@/data/nys-data";
import { MagneticWrap } from "@/components/ui/MagneticWrap";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface ContactSectionProps {
  selectedTopic: string;
  onClearTopic: () => void;
}

export function ContactSection({
  selectedTopic,
  onClearTopic,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [localTopic, setLocalTopic] = useState("Bienes Raíces e Inversiones");
  const topic = selectedTopic || localTopic;
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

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

      gsap.from(".contact-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          topic,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data.error || "No pudimos procesar su solicitud. Intente nuevamente."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        "Su consulta ha sido recibida. Nuestro equipo comercial se pondrá en contacto a la brevedad."
      );
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setMessage("");
      onClearTopic();
    } catch {
      setStatus("error");
      setFeedback(
        "Ocurrió un error de conexión. Puede escribirnos directamente a contacto@nys.cl."
      );
    }
  };

  const topicOptions = [
    ...BUSINESS_AREAS.map((a) => a.title),
    ...(selectedTopic &&
    !BUSINESS_AREAS.some((a) => a.title === selectedTopic)
      ? [selectedTopic]
      : []),
    "Consulta general",
  ];

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative bg-[#F2F1ED] text-[#111315] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header Meta */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111315]/12 pb-5">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#62676E]">
            <span className="text-[#CE1156] font-semibold">05</span>
            <span>Contacto</span>
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#62676E]">
            Atención Directa &amp; Confidencial
          </span>
        </div>

        {/* Monumental Display Headline */}
        <div className="mt-14 lg:mt-16">
          <h2
            ref={titleRef}
            className="max-w-4xl font-display text-[clamp(2.4rem,5.5vw,5rem)] font-light leading-[1.01] tracking-[-0.035em] text-[#111315]"
          >
            Construyamos nuevas oportunidades.
          </h2>
        </div>

        {/* Asymmetric 2-Column Editorial Layout */}
        <div className="mt-16 grid grid-cols-1 gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Left: Verified Direct Contact & Platforms */}
          <div className="contact-reveal lg:col-span-5 flex flex-col justify-between space-y-10">
            <div className="space-y-8">
              <p className="max-w-md text-base leading-relaxed text-[#4B5056]">
                Conversemos sobre requerimientos de locaciones comerciales,
                intermediación de activos, terrenos para desarrollo o asesoría
                inmobiliaria corporativa.
              </p>

              <div className="space-y-6 border-t border-[#111315]/12 pt-8">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="group flex items-start justify-between border-b border-[#111315]/12 pb-5"
                >
                  <div className="flex items-start gap-4">
                    <Mail
                      className="mt-1 h-4 w-4 text-[#CE1156]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#62676E]">
                        Correo corporativo
                      </p>
                      <p className="mt-1 font-display text-xl sm:text-2xl font-light text-[#111315] group-hover:text-[#CE1156] transition-colors">
                        {SITE_CONFIG.contact.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#62676E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#CE1156]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="group flex items-start justify-between border-b border-[#111315]/12 pb-5"
                >
                  <div className="flex items-start gap-4">
                    <Phone
                      className="mt-1 h-4 w-4 text-[#CE1156]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#62676E]">
                        Teléfono directo
                      </p>
                      <p className="mt-1 font-display text-xl sm:text-2xl font-light text-[#111315] group-hover:text-[#CE1156] transition-colors">
                        {SITE_CONFIG.contact.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#62676E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#CE1156]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE_CONFIG.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between border-b border-[#111315]/12 pb-5"
                >
                  <div className="flex items-start gap-4">
                    <MapPin
                      className="mt-1 h-4 w-4 text-[#CE1156]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#62676E]">
                        Oficina principal
                      </p>
                      <p className="mt-1 font-display text-lg sm:text-xl font-light text-[#111315] group-hover:text-[#CE1156] transition-colors">
                        {SITE_CONFIG.contact.address}
                      </p>
                      <p className="text-sm text-[#62676E]">
                        {SITE_CONFIG.contact.city}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#62676E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#CE1156]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Direct Ecosystem Portals */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={SITE_CONFIG.oficinaVirtualUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[#111315]/15 bg-white/60 px-4 py-3.5 text-xs uppercase tracking-[0.14em] text-[#111315] hover:border-[#CE1156] hover:bg-[#111315] hover:text-[#F2F1ED] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5 text-[#CE1156]" aria-hidden="true" />
                  Oficina Virtual
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.residencialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[#111315]/15 bg-white/60 px-4 py-3.5 text-xs uppercase tracking-[0.14em] text-[#111315] hover:border-[#CE1156] hover:bg-[#111315] hover:text-[#F2F1ED] transition-colors"
              >
                <span>NYS Residencial</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Minimalist Architectural Inquiry Form */}
          <div className="contact-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border border-[#111315]/12 bg-white/55 p-7 sm:p-10 lg:p-12"
              noValidate
            >
              <div className="mb-8 flex items-center justify-between border-b border-[#111315]/10 pb-4">
                <h3 className="font-display text-lg font-medium text-[#111315]">
                  Formulario de consulta comercial
                </h3>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#62676E]">
                  Respuesta directa
                </span>
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#62676E]"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. María José Fuentes"
                    className="mt-2 w-full border-b border-[#111315]/25 bg-transparent py-2.5 text-sm text-[#111315] placeholder:text-[#92979D] focus:border-[#CE1156] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#62676E]"
                  >
                    Empresa / Institución
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nombre de su organización"
                    className="mt-2 w-full border-b border-[#111315]/25 bg-transparent py-2.5 text-sm text-[#111315] placeholder:text-[#92979D] focus:border-[#CE1156] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#62676E]"
                  >
                    Correo electrónico *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@empresa.cl"
                    className="mt-2 w-full border-b border-[#111315]/25 bg-transparent py-2.5 text-sm text-[#111315] placeholder:text-[#92979D] focus:border-[#CE1156] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#62676E]"
                  >
                    Teléfono
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+56 9 0000 0000"
                    className="mt-2 w-full border-b border-[#111315]/25 bg-transparent py-2.5 text-sm text-[#111315] placeholder:text-[#92979D] focus:border-[#CE1156] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="mt-7">
                <label
                  htmlFor="contact-topic"
                  className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#62676E]"
                >
                  Área de interés / Asunto
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => {
                    onClearTopic();
                    setLocalTopic(e.target.value);
                  }}
                  className="mt-2 w-full border-b border-[#111315]/25 bg-transparent py-2.5 text-sm text-[#111315] focus:border-[#CE1156] focus:outline-none transition-colors cursor-pointer"
                >
                  {topicOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-7">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#62676E]"
                >
                  Detalle del requerimiento *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Indíquenos ubicación de interés, superficie estimada, tipo de operación o asesoría requerida..."
                  className="mt-2 w-full resize-none border-b border-[#111315]/25 bg-transparent py-2.5 text-sm text-[#111315] placeholder:text-[#92979D] focus:border-[#CE1156] focus:outline-none transition-colors"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-6 flex items-start gap-3 border p-4 text-sm ${
                    status === "success"
                      ? "border-[#111315]/20 bg-[#F2F1ED] text-[#111315]"
                      : "border-[#CE1156]/40 bg-[#CE1156]/5 text-[#CE1156]"
                  }`}
                >
                  {status === "success" && (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#CE1156]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <MagneticWrap>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex items-center justify-center gap-3 bg-[#111315] px-8 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#F2F1ED] transition-all duration-300 hover:bg-[#CE1156] disabled:opacity-50 cursor-pointer"
                  >
                    <span>
                      {status === "submitting"
                        ? "Enviando consulta..."
                        : "Enviar consulta"}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </MagneticWrap>

                <p className="text-[11px] text-[#62676E]">
                  Toda consulta es tratada bajo estricta confidencialidad.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
