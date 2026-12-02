"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "@/context/LanguageContext";
import { CupWaveBackdrop, CupWaveDivider } from "./BrandMark";

export function SpaceSection() {
  const { isAr, t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const cards = t.space.cards;
  const activeCard = cards[activeIdx] ?? cards[0];

  const handleStep = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + cards.length) % cards.length);
  };

  return (
    <section
      id="space"
      className="scroll-mt-16 relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24 bg-cream-soft/45"
    >
      <CupWaveDivider
        flip
        sunPosition="right"
        className="absolute top-0 inset-x-0 h-10 sm:h-14 opacity-75"
      />
      <CupWaveBackdrop variant="section" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
          {/* Left / Start: Editorial Story & Interactive Chapters */}
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-caramel">
                {t.space.eyebrow}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] font-medium text-pine-deep">
                {t.space.title}
              </h2>
              <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                {t.space.subtitle}
              </p>
            </div>

            {/* Mobile Compact Chapter Pills */}
            <div className="flex items-center gap-2 md:hidden overflow-x-auto hide-scroll pb-1">
              {cards.map((card, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs transition-all cursor-pointer ${
                      active
                        ? "border-pine bg-pine text-cream font-medium shadow-2xs"
                        : "border-pine/15 bg-card/80 text-ink-soft"
                    }`}
                  >
                    <span className="font-num text-[10px] opacity-75">0{idx + 1}</span>
                    <span>{card.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Interactive Chapter Index */}
            <div className="hidden md:block divide-y divide-line border-y border-line">
              {cards.map((card, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="group w-full py-4 text-start transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-num text-xs transition-colors ${
                            active ? "text-caramel font-semibold" : "text-ink-soft/55"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-editorial text-2xl transition-colors ${
                            active
                              ? "text-pine-deep font-medium"
                              : "text-ink-soft/75 group-hover:text-pine"
                          }`}
                        >
                          {card.title}
                        </span>
                      </div>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all ${
                          active ? "bg-pine scale-125" : "bg-transparent"
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2 ps-7 text-[13px] leading-relaxed text-ink-soft">
                            {card.caption}
                          </p>
                          <span className="mt-2 ms-7 inline-block rounded-full bg-cream px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-pine/80 border border-pine/10">
                            {card.tag}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right / End: Dual-Layer Editorial Photo Collage */}
          <div className="md:col-span-7">
            <div className="relative mx-auto max-w-[460px] md:max-w-none pb-8 sm:pb-10 pe-3 sm:pe-6">
              {/* Soft ambient circle behind the collage (echoing the cup sun) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 -start-5 h-32 w-32 sm:h-44 sm:w-44 rounded-full bg-caramel/15 blur-xl"
              />

              {/* Main Focal Photograph */}
              <div className="relative aspect-[4/4.1] sm:aspect-[5/4.4] overflow-hidden rounded-[28px] sm:rounded-[34px] border border-pine/10 bg-cream shadow-[0_22px_55px_rgba(15,76,74,0.1)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCard.image}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeCard.image}
                      alt={activeCard.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/45 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Step Controls inside bottom-start of Main Photo */}
                <div className="absolute bottom-3.5 start-3.5 sm:bottom-5 sm:start-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous"
                    className="grid h-9 w-9 place-items-center rounded-full bg-cream/90 text-pine-deep hover:bg-cream transition-colors shadow-xs cursor-pointer"
                  >
                    {isAr ? (
                      <ArrowRight size={15} weight="bold" />
                    ) : (
                      <ArrowLeft size={15} weight="bold" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next"
                    className="grid h-9 w-9 place-items-center rounded-full bg-cream/90 text-pine-deep hover:bg-cream transition-colors shadow-xs cursor-pointer"
                  >
                    {isAr ? (
                      <ArrowLeft size={15} weight="bold" />
                    ) : (
                      <ArrowRight size={15} weight="bold" />
                    )}
                  </button>
                  <span className="font-num ms-1 rounded-full bg-pine-deep/75 px-2.5 py-1 text-[11px] font-medium text-cream backdrop-blur-xs">
                    0{activeIdx + 1} / 0{cards.length}
                  </span>
                </div>
              </div>

              {/* Overlapping Tucked Detail Frame (Second Complementary Photo) */}
              <div className="absolute bottom-0 end-0 w-32 h-36 sm:w-44 sm:h-48 overflow-hidden rounded-[22px] sm:rounded-[26px] border-[4px] sm:border-[5px] border-cream bg-cream-soft shadow-[0_18px_40px_rgba(15,76,74,0.18)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCard.detailImage}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeCard.detailImage}
                      alt={`${activeCard.title} detail`}
                      fill
                      sizes="(max-width: 640px) 140px, 180px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Active Caption below visual */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard.title}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-4 md:hidden space-y-1 px-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-2xl font-medium text-pine-deep">
                    {activeCard.title}
                  </h3>
                  <span className="rounded-full bg-card px-2.5 py-0.5 text-[10px] font-medium text-pine/80 border border-pine/10">
                    {activeCard.tag}
                  </span>
                </div>
                <p className="text-xs text-ink-soft leading-relaxed">{activeCard.caption}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
