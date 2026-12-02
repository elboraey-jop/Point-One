"use client";

import { ArrowUpRight, Clock, MapPin, Phone } from "@phosphor-icons/react";
import { CAFE } from "@/data/menu";
import { useLanguage } from "@/context/LanguageContext";
import { BrandMark, CupWaveDivider } from "./BrandMark";

export function Footer() {
  const { isAr, t } = useLanguage();

  return (
    <footer
      id="visit"
      className="scroll-mt-16 relative bg-pine text-cream pt-12 sm:pt-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 space-y-3">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#DDA469]">
              {t.footer.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-cream">
              {t.footer.title}
            </h2>
            <BrandMark compact tone="cream" className="pt-2" />
          </div>

          <div className="md:col-span-6 grid gap-4 sm:grid-cols-2 text-xs sm:text-[13px]">
            <div className="rounded-2xl border border-cream/12 bg-pine-deep/45 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-cream font-medium">
                <MapPin size={15} className="text-[#DDA469] shrink-0" />
                <span>{t.footer.addressLabel}</span>
              </div>
              <p className="text-cream/75 leading-relaxed">
                {isAr ? CAFE.addressAr : CAFE.addressEn}
              </p>
              <a
                href={CAFE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#DDA469] hover:text-cream transition-colors pt-1"
              >
                <span>{t.footer.openMaps}</span>
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="rounded-2xl border border-cream/12 bg-pine-deep/45 p-4 space-y-2.5">
              <div>
                <div className="flex items-center gap-1.5 text-cream font-medium">
                  <Clock size={15} className="text-[#DDA469] shrink-0" />
                  <span>{t.footer.hoursLabel}</span>
                </div>
                <p className="text-cream/75 mt-1">{isAr ? CAFE.hoursAr : CAFE.hoursEn}</p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-cream font-medium">
                  <Phone size={15} className="text-[#DDA469] shrink-0" />
                  <span>{t.footer.phoneLabel}</span>
                </div>
                <a
                  href={`tel:${CAFE.phoneRaw}`}
                  dir="ltr"
                  className="font-num text-cream font-semibold inline-block mt-0.5 hover:text-[#DDA469] transition-colors"
                >
                  {CAFE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pb-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-cream/65 border-t border-cream/12 pt-5">
          <p>{t.footer.copyright}</p>
          <p className="font-num">{CAFE.phoneDisplay}</p>
        </div>
      </div>

      {/* Cup wave signature on petrol background */}
      <CupWaveDivider tone="dark" sunPosition="right" className="h-14 sm:h-20" />
    </footer>
  );
}
