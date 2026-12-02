"use client";

import { Translate } from "@phosphor-icons/react";
import { BrandMark } from "./BrandMark";
import { TrayBagIcon } from "./Icons";
import { useLanguage } from "@/context/LanguageContext";

export function Header({
  cartCount,
  onOpenCart,
}: {
  cartCount: number;
  onOpenCart: () => void;
}) {
  const { t, toggleLocale } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 h-15 sm:h-16 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={scrollToTop}
          className="text-start cursor-pointer focus:outline-none"
          aria-label="Point One Home"
        >
          <BrandMark compact />
        </button>

        {/* Minimal Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-ink-soft">
          <a href="#menu" className="hover:text-pine transition-colors">
            {t.nav.menu}
          </a>
          <a href="#space" className="hover:text-pine transition-colors">
            {t.nav.space}
          </a>
          <a href="#visit" className="hover:text-pine transition-colors">
            {t.nav.visit}
          </a>
        </nav>

        {/* Actions: Language Toggle + Cart */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.nav.switchAria}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-pine/15 bg-card/80 px-3 text-xs font-medium text-pine hover:border-pine/35 transition-colors cursor-pointer"
          >
            <Translate size={14} weight="regular" className="text-pine/80" />
            <span>{t.nav.switchLang}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t.nav.cart}
            className="relative inline-flex h-9 items-center gap-2 rounded-full bg-pine px-3.5 text-xs font-medium text-cream hover:bg-pine-deep transition-colors cursor-pointer"
          >
            <TrayBagIcon size={16} />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            {cartCount > 0 && (
              <span className="font-num inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-caramel px-1 text-[11px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
