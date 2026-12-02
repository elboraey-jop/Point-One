"use client";

import { useMemo, useState } from "react";
import { Header } from "./Header";
import { TrayBagIcon } from "./Icons";
import { Hero } from "./Hero";
import { SpaceSection } from "./SpaceSection";
import { MenuSection, type DraftOrder } from "./MenuSection";
import { Footer } from "./Footer";
import { CartDrawer, type CartLine } from "./CartDrawer";
import { SplashScreen } from "./SplashScreen";
import { SmoothScroll } from "./SmoothScroll";
import { useLanguage } from "@/context/LanguageContext";
import { formatPrice } from "@/lib/utils";

export function HomeExperience() {
  const { t } = useLanguage();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const total = useMemo(
    () => lines.reduce((sum, line) => sum + line.variant.price * line.qty, 0),
    [lines]
  );

  const handleAdd = (draft: DraftOrder) => {
    const key = `${draft.item.id}|${draft.variant.labelEn}|${draft.option?.en ?? ""}`;
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (!existing) return [...current, { ...draft, key }];
      return current.map((line) =>
        line.key === key ? { ...line, qty: line.qty + draft.qty } : line
      );
    });
  };

  return (
    <div className={`min-h-screen flex flex-col ${count > 0 ? "pb-20 sm:pb-0" : ""}`}>
      <SmoothScroll />
      <SplashScreen />
      <Header cartCount={count} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <Hero />
        <SpaceSection />
        <MenuSection onAdd={handleAdd} cartLines={lines} />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        lines={lines}
        onClose={() => setCartOpen(false)}
        onRemove={(key) => setLines((curr) => curr.filter((l) => l.key !== key))}
        onClearCart={() => setLines([])}
        onChangeQty={(key, delta) =>
          setLines((curr) =>
            curr
              .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
              .filter((l) => l.qty > 0)
          )
        }
      />

      {/* Thumb-friendly Floating Mobile Order Bar */}
      {count > 0 && (
        <div className="fixed inset-x-4 bottom-[max(0.85rem,env(safe-area-inset-bottom))] z-40 sm:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex h-13 w-full items-center justify-between rounded-full bg-pine px-5 text-cream shadow-[0_12px_30px_rgba(15,76,74,0.28)] active:scale-[0.98] transition-transform cursor-pointer"
          >
            <span className="flex items-center gap-2 text-xs font-medium">
              <TrayBagIcon size={17} />
              <span>{t.cart.mobileBarLabel}</span>
              <span className="font-num inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cream/20 px-1.5 text-[11px] font-semibold">
                {count}
              </span>
            </span>

            <strong className="font-num text-base font-semibold">
              {formatPrice(total)} {t.currencyShort}
            </strong>
          </button>
        </div>
      )}
    </div>
  );
}
