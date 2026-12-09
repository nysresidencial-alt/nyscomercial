import Image from "next/image";
import { cn } from "@/lib/utils";

interface NysLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Renders the authentic NYS corporate identity.
 * - On dark surfaces: renders the original NYS logo asset directly (white wordmark + crimson monogram).
 * - On ivory/light surfaces: renders the crisp crimson NYS monogram with dark architectural typography
 *   matching the original logo lockup so legibility and contrast remain WCAG AAA.
 */
export function NysLogo({
  variant = "dark",
  compact = false,
  className,
}: NysLogoProps) {
  if (variant === "dark") {
    return (
      <span className={cn("inline-flex items-center gap-3", className)}>
        <Image
          src="/images/brand/logo-nys.png"
          alt="NYS — Negocios y Soluciones Inmobiliarias, Consultores Inmobiliarios desde 1999"
          width={compact ? 148 : 186}
          height={compact ? 41 : 51}
          priority
          className={cn(
            "w-auto object-contain transition-opacity duration-300",
            compact ? "h-8 sm:h-9" : "h-10 sm:h-11"
          )}
        />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className="font-display text-[26px] font-light tracking-[-0.06em] leading-none text-[#CE1156] select-none"
        aria-hidden="true"
      >
        N
        <span className="inline-block translate-y-[2px] text-[22px] font-normal">
          y
        </span>
        S
      </span>
      <span className="h-7 w-px bg-[#111315]/20" aria-hidden="true" />
      <span className="flex flex-col leading-none text-left">
        <span className="font-display text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#111315]">
          Negocios y Soluciones
        </span>
        <span className="font-display text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#111315] mt-[2px]">
          Inmobiliarias
        </span>
        {!compact && (
          <span className="text-[8px] tracking-[0.18em] uppercase text-[#62676E] mt-[3px]">
            Desde 1999
          </span>
        )}
      </span>
    </span>
  );
}
