"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "@phosphor-icons/react";
import { useLanguage } from "@/context/LanguageContext";
import { CupWaveBackdrop } from "./BrandMark";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[calc(100svh-3.75rem)] md:min-h-[calc(100svh-4rem)] flex-col justify-between md:justify-center overflow-hidden pt-4 pb-16 sm:pt-6 sm:pb-20 md:py-16">
      <CupWaveBackdrop variant="hero" />
      <div className="relative z-10 mx-auto md:my-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-6 sm:gap-7 md:grid-cols-12 md:gap-10">
          {/* Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="md:col-span-6 space-y-3.5 sm:space-y-4 md:space-y-5 text-center md:text-start"
          >
            <p className="inline-flex items-center gap-1.5 rounded-full border border-pine/15 bg-card/80 px-3.5 py-1 text-[11px] font-medium tracking-wide text-pine/85">
              <MapPin size={13} className="text-caramel shrink-0" />
              <span>{t.hero.eyebrow}</span>
            </p>

            <h1 className="font-editorial text-[2.4rem] leading-[1.05] sm:text-5xl lg:text-[3.75rem] font-medium text-pine-deep tracking-tight">
              <span className="block">{t.hero.titleLine1}</span>
              <span className="block text-caramel">{t.hero.titleLine2}</span>
            </h1>

            <p className="mx-auto max-w-md text-[13.5px] sm:text-[15px] leading-relaxed text-ink-soft md:mx-0">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-0.5 md:pt-1 md:justify-start">
              <a
                href="#menu"
                className="inline-flex h-10 sm:h-11 items-center gap-2 rounded-full bg-pine px-5 sm:px-6 text-xs sm:text-[13px] font-medium text-cream shadow-xs hover:bg-pine-deep transition-all active:scale-[0.98]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowDown size={14} weight="bold" />
              </a>

              <a
                href="#visit"
                className="inline-flex h-10 sm:h-11 items-center rounded-full border border-pine/20 bg-transparent px-5 text-xs sm:text-[13px] font-medium text-pine hover:bg-pine/5 transition-colors"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            {/* Quiet 3-word signature */}
            <div className="flex items-center justify-center gap-3 pt-1 md:pt-2 text-[10.5px] sm:text-[11px] tracking-[0.18em] uppercase text-ink-soft/80 md:justify-start">
              {t.hero.pills.map((pill, idx) => (
                <span key={pill} className="inline-flex items-center gap-3">
                  <span>{pill}</span>
                  {idx < t.hero.pills.length - 1 && (
                    <span className="h-1 w-1 rounded-full bg-caramel/60" />
                  )}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Calm Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
            className="md:col-span-6"
          >
            <div className="relative mx-auto max-w-[340px] sm:max-w-[390px] md:max-w-[440px]">
              <div className="relative aspect-[4/4.25] md:aspect-[4/4.3] overflow-hidden rounded-[26px] sm:rounded-[28px] border border-pine/10 bg-cream-soft shadow-[0_18px_45px_rgba(15,76,74,0.08)]">
                <Image
                  src="/images/hero-mornings.jpg"
                  alt="Point One slow mornings coffee and croissant"
                  fill
                  priority
                  sizes="(max-width: 768px) 92vw, 420px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
