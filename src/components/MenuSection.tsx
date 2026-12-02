"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, X } from "@phosphor-icons/react";
import {
  MENU_ITEMS,
  MENU_TABS,
  type MenuItem,
  type MenuOption,
  type MenuTabId,
  type MenuVariant,
} from "@/data/menu";
import { useLanguage } from "@/context/LanguageContext";
import { formatPrice } from "@/lib/utils";
import { CupWaveBackdrop, CupWaveDivider } from "./BrandMark";
import {
  CatBakeryIcon,
  CatCoffeeIcon,
  CatColdIcon,
  CatDessertIcon,
  CatJuiceIcon,
  CatTeaIcon,
  getMenuItemIcon,
  SearchThinIcon,
} from "./Icons";

export interface DraftOrder {
  item: MenuItem;
  variant: MenuVariant;
  option?: MenuOption;
  qty: number;
}

const TAB_META: Record<
  MenuTabId,
  {
    Icon: React.ComponentType<{ size?: number; className?: string }>;
    image: string;
    noteEn: string;
    noteAr: string;
  }
> = {
  coffee: {
    Icon: CatCoffeeIcon,
    image: "/images/espresso-cup.jpg",
    noteEn: "Espresso shots, Turkish blends, and signature hot or iced lattes.",
    noteAr: "إسبريسو، قهوة تركي، ولاتيهات مميزة سخنة ومثلجة.",
  },
  cold: {
    Icon: CatColdIcon,
    image: "/images/chill-iced-latte.jpg",
    noteEn: "Velvety milkshakes and blended frappés to keep it cool.",
    noteAr: "فرابيه وميلك شيك بارد ومنعش طول اليوم.",
  },
  juice: {
    Icon: CatJuiceIcon,
    image: "/images/hero-mornings.jpg",
    noteEn: "Freshly squeezed juices, sparkling mixes, and fruit smoothies.",
    noteAr: "عصائر طازجة، مكسات صودا منعشة، وسموذي فواكه.",
  },
  bakery: {
    Icon: CatBakeryIcon,
    image: "/images/croissants.jpg",
    noteEn: "Flaky golden croissants — savory classics and sweet fillings.",
    noteAr: "كرواسون هَش بالزبدة بحشوات حادقة وحلوة طازجة.",
  },
  desserts: {
    Icon: CatDessertIcon,
    image: "/images/honey-cake.jpg",
    noteEn: "Signature cakes, warm molten, waffles, and 10 or 20pc mini pancakes.",
    noteAr: "كيكات خاصة، مولتن، وافل، وميني بان كيك 10 أو 20 قطعة.",
  },
  more: {
    Icon: CatTeaIcon,
    image: "/images/winter-mug.jpg",
    noteEn: "Warm teas, soothing herbs, soft drinks, and custom add-ons.",
    noteAr: "شاي وأعشاب دافية، مشروبات غازية، وإضافات لطلبك.",
  },
};

export function MenuSection({
  onAdd,
  cartLines = [],
}: {
  onAdd: (draft: DraftOrder) => void;
  cartLines?: { item: MenuItem; qty: number }[];
}) {
  const { isAr, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<MenuTabId>("coffee");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);

  const itemQtyInCart = useMemo(() => {
    const map = new Map<string, number>();
    for (const line of cartLines) {
      map.set(line.item.id, (map.get(line.item.id) ?? 0) + line.qty);
    }
    return map;
  }, [cartLines]);

  const addons = useMemo(
    () => MENU_ITEMS.filter((i) => i.groupEn === "Add-ons"),
    []
  );

  const groupedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? MENU_ITEMS.filter(
          (item) =>
            item.nameEn.toLowerCase().includes(q) ||
            item.nameAr.includes(q) ||
            item.groupEn.toLowerCase().includes(q) ||
            item.groupAr.includes(q)
        )
      : MENU_ITEMS.filter((item) => item.tab === activeTab);

    const groups: { key: string; titleEn: string; titleAr: string; items: MenuItem[] }[] = [];
    for (const item of filtered) {
      let group = groups.find((g) => g.key === item.groupEn);
      if (!group) {
        group = {
          key: item.groupEn,
          titleEn: item.groupEn,
          titleAr: item.groupAr,
          items: [],
        };
        groups.push(group);
      }
      group.items.push(item);
    }
    return groups;
  }, [activeTab, searchQuery]);

  const flashAdded = (key: string) => {
    setJustAddedKey(key);
    setTimeout(() => {
      setJustAddedKey((curr) => (curr === key ? null : curr));
    }, 850);
  };

  const handleDirectAdd = (item: MenuItem, variant: MenuVariant, option?: MenuOption) => {
    onAdd({ item, variant, option, qty: 1 });
    flashAdded(`${item.id}-${variant.labelEn}-${option?.en ?? ""}`);
  };

  const handleToggleExpand = (item: MenuItem) => {
    if (expandedId === item.id) {
      setExpandedId(null);
      return;
    }
    setSelectedVariantIdx(0);
    setSelectedOptionIdx(0);
    setExpandedId(item.id);
  };

  const handleTabSelect = (id: MenuTabId) => {
    setSearchQuery("");
    setExpandedId(null);
    setActiveTab(id);
  };

  const activeMeta = TAB_META[activeTab];
  const activeTabObj = MENU_TABS.find((tab) => tab.id === activeTab) ?? MENU_TABS[0];

  return (
    <section
      id="menu"
      className="scroll-mt-16 relative overflow-x-clip pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      <CupWaveDivider
        flip
        sunPosition="left"
        className="absolute top-0 inset-x-0 h-10 sm:h-14 opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 space-y-6">
        {/* Heading + Minimal Search */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md space-y-1.5">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-caramel">
              {t.menu.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-pine-deep">
              {t.menu.title}
            </h2>
            <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">{t.menu.subtitle}</p>
          </div>

          <div className="relative w-full md:w-72">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              className="w-full h-10 rounded-full border border-pine/15 bg-card/90 ps-10 pe-9 text-xs sm:text-[13px] text-ink placeholder:text-ink-soft/55 focus:outline-none focus:border-pine transition-colors"
            />
            <SearchThinIcon
              size={15}
              className="absolute top-1/2 -translate-y-1/2 start-3.5 text-pine/60 pointer-events-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 -translate-y-1/2 end-3 text-ink-soft hover:text-pine cursor-pointer"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Visual Illustrated Category Tray (3x2 on mobile, 6-col on desktop) */}
        {!searchQuery && (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-2.5">
            {MENU_TABS.map((tab) => {
              const active = activeTab === tab.id;
              const { Icon } = TAB_META[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabSelect(tab.id)}
                  className={`group relative flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 text-center transition-all cursor-pointer ${
                    active
                      ? "border-pine bg-pine text-cream shadow-[0_10px_24px_rgba(15,76,74,0.16)]"
                      : "border-pine/10 bg-card/75 text-ink-soft hover:border-pine/30 hover:bg-card hover:text-pine"
                  }`}
                >
                  <Icon
                    size={20}
                    className={`transition-transform duration-200 group-hover:scale-105 ${
                      active ? "text-[#DDA469]" : "text-pine/75"
                    }`}
                  />
                  <span className="text-[11px] sm:text-xs font-medium leading-tight">
                    {isAr ? tab.labelAr : tab.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Tactile Café Ledger Paper Sheet */}
        <div className="rounded-[28px] border border-pine/12 bg-card/90 shadow-[0_18px_48px_rgba(15,76,74,0.05)] overflow-hidden">
          {/* Category Visual Header Strip */}
          {!searchQuery && (
            <div className="flex items-center gap-4 border-b border-line bg-cream-soft/45 px-4 py-4 sm:px-7 sm:py-5">
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-2xl border border-pine/10 bg-cream">
                <Image
                  src={activeMeta.image}
                  alt={isAr ? activeTabObj.labelAr : activeTabObj.labelEn}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-pine-deep leading-none">
                  {isAr ? activeTabObj.labelAr : activeTabObj.labelEn}
                </h3>
                <p className="mt-1 text-[11px] sm:text-xs text-ink-soft leading-relaxed">
                  {isAr ? activeMeta.noteAr : activeMeta.noteEn}
                </p>
              </div>
            </div>
          )}

          {/* Ledger Items */}
          <div className="p-4 sm:p-7">
            {groupedItems.length === 0 ? (
              <p className="py-12 text-center text-sm text-ink-soft">{t.menu.noResults}</p>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={searchQuery ? `search-${searchQuery}` : activeTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-8"
                >
                  {groupedItems.map((group) => (
                    <div key={group.key}>
                      {/* Ledger Subheading */}
                      <div className="flex items-center gap-3 mb-3">
                        <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-caramel shrink-0">
                          {isAr ? group.titleAr : group.titleEn}
                        </h4>
                        <span className="h-px flex-1 bg-line" />
                        <span className="font-num text-[10px] text-ink-soft/70 shrink-0">
                          {group.items.length}
                        </span>
                      </div>

                      {/* Two-column Ledger Rows on Desktop */}
                      <div className="grid gap-x-10 md:grid-cols-2">
                        {group.items.map((item) => {
                          const hasOptions = Boolean(item.options && item.options.length > 0);
                          const hasMultiVariants = item.variants.length > 1;
                          const isExpanded = expandedId === item.id;
                          const inCartCount = itemQtyInCart.get(item.id) ?? 0;
                          const ItemIcon = getMenuItemIcon(item);

                          // Case 1: Simple 1-price item with dotted café leader line
                          if (!hasOptions && !hasMultiVariants) {
                            const variant = item.variants[0];
                            const added = justAddedKey === `${item.id}-${variant.labelEn}-`;

                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleDirectAdd(item, variant)}
                                className="group flex w-full items-center gap-2.5 py-2.5 text-start cursor-pointer"
                              >
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-cream-soft/80 text-pine/75 group-hover:bg-pine/10 group-hover:text-pine transition-colors">
                                  <ItemIcon size={15} />
                                </span>

                                <span className="flex items-center gap-1.5 min-w-0 shrink">
                                  <span className="text-[13.5px] sm:text-[14px] font-medium text-ink group-hover:text-pine transition-colors truncate">
                                    {isAr ? item.nameAr : item.nameEn}
                                  </span>
                                  {inCartCount > 0 && (
                                    <span className="font-num shrink-0 rounded-full bg-pine/10 px-1.5 py-0.5 text-[10px] font-semibold text-pine">
                                      {inCartCount}×
                                    </span>
                                  )}
                                </span>

                                <span
                                  aria-hidden="true"
                                  className="flex-1 border-b border-dotted border-pine/20 translate-y-[2px]"
                                />

                                <span className="font-num text-[13px] sm:text-[14px] font-semibold text-pine-deep shrink-0">
                                  {formatPrice(variant.price)}
                                </span>

                                <span
                                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all ${
                                    added
                                      ? "border-pine bg-pine text-cream scale-95"
                                      : "border-pine/20 bg-cream text-pine group-hover:bg-pine group-hover:text-cream"
                                  }`}
                                >
                                  {added ? (
                                    <Check size={11} weight="bold" />
                                  ) : (
                                    <Plus size={11} weight="bold" />
                                  )}
                                </span>
                              </button>
                            );
                          }

                          // Case 2: Multiple variants (Hot/Iced, Single/Double, 10p/20p) -> dotted line + inline 1-tap chips
                          if (!hasOptions && hasMultiVariants) {
                            return (
                              <div
                                key={item.id}
                                className="flex flex-wrap items-center justify-between gap-2 py-2.5 border-b border-dotted border-pine/15 md:border-none"
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-cream-soft/80 text-pine/75">
                                    <ItemIcon size={15} />
                                  </span>
                                  <span className="text-[13.5px] sm:text-[14px] font-medium text-ink truncate">
                                    {isAr ? item.nameAr : item.nameEn}
                                  </span>
                                  {inCartCount > 0 && (
                                    <span className="font-num shrink-0 rounded-full bg-pine/10 px-1.5 py-0.5 text-[10px] font-semibold text-pine">
                                      {inCartCount}×
                                    </span>
                                  )}
                                </span>

                                <div className="flex items-center gap-1.5 shrink-0 ms-auto">
                                  {item.variants.map((variant) => {
                                    const added =
                                      justAddedKey === `${item.id}-${variant.labelEn}-`;
                                    return (
                                      <button
                                        key={variant.labelEn}
                                        type="button"
                                        onClick={() => handleDirectAdd(item, variant)}
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-all active:scale-95 cursor-pointer ${
                                          added
                                            ? "border-pine bg-pine text-cream font-medium"
                                            : "border-pine/15 bg-cream/90 text-pine-deep hover:border-pine/40 hover:bg-cream-soft"
                                        }`}
                                      >
                                        <span>{isAr ? variant.labelAr : variant.labelEn}</span>
                                        <span className="font-num font-semibold">
                                          {formatPrice(variant.price)}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          }

                          // Case 3: Has flavor options -> inline ledger expand
                          const minPrice = Math.min(...item.variants.map((v) => v.price));
                          const selectedVariant =
                            item.variants[selectedVariantIdx] ?? item.variants[0];
                          const selectedOption = item.options?.[selectedOptionIdx];

                          return (
                            <div
                              key={item.id}
                              className={isExpanded ? "md:col-span-2 my-1.5" : ""}
                            >
                              <button
                                type="button"
                                onClick={() => handleToggleExpand(item)}
                                className="group flex w-full items-center gap-2.5 py-2.5 text-start cursor-pointer"
                              >
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-xl bg-cream-soft/80 text-pine/75 group-hover:bg-pine/10 group-hover:text-pine transition-colors">
                                  <ItemIcon size={15} />
                                </span>

                                <span className="flex items-center gap-1.5 min-w-0 shrink">
                                  <span className="text-[13.5px] sm:text-[14px] font-medium text-ink group-hover:text-pine transition-colors truncate">
                                    {isAr ? item.nameAr : item.nameEn}
                                  </span>
                                  {inCartCount > 0 && (
                                    <span className="font-num shrink-0 rounded-full bg-pine/10 px-1.5 py-0.5 text-[10px] font-semibold text-pine">
                                      {inCartCount}×
                                    </span>
                                  )}
                                  <span className="hidden sm:inline text-[11px] text-caramel/85 truncate">
                                    ({item.options?.length})
                                  </span>
                                </span>

                                <span
                                  aria-hidden="true"
                                  className="flex-1 border-b border-dotted border-pine/20 translate-y-[2px]"
                                />

                                <span className="font-num text-[13px] sm:text-[14px] font-semibold text-pine-deep shrink-0">
                                  {formatPrice(minPrice)}
                                </span>

                                <span
                                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-transform ${
                                    isExpanded
                                      ? "border-pine bg-pine text-cream rotate-45"
                                      : "border-pine/20 bg-cream text-pine"
                                  }`}
                                >
                                  <Plus size={11} weight="bold" />
                                </span>
                              </button>

                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="mb-2 rounded-2xl border border-pine/15 bg-cream/65 p-3.5 space-y-2.5">
                                      {hasMultiVariants && (
                                        <div className="flex flex-wrap gap-1.5">
                                          {item.variants.map((v, idx) => (
                                            <button
                                              key={v.labelEn}
                                              type="button"
                                              onClick={() => setSelectedVariantIdx(idx)}
                                              className={`rounded-full border px-3 py-1 text-[11px] transition-all cursor-pointer ${
                                                idx === selectedVariantIdx
                                                  ? "border-pine bg-pine text-cream font-medium"
                                                  : "border-pine/15 bg-card text-ink-soft"
                                              }`}
                                            >
                                              {isAr ? v.labelAr : v.labelEn} ·{" "}
                                              <span className="font-num font-semibold">
                                                {formatPrice(v.price)}
                                              </span>
                                            </button>
                                          ))}
                                        </div>
                                      )}

                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex flex-wrap gap-1.5">
                                          {item.options?.map((opt, idx) => (
                                            <button
                                              key={opt.en}
                                              type="button"
                                              onClick={() => setSelectedOptionIdx(idx)}
                                              className={`rounded-full border px-3 py-1 text-[11px] transition-all cursor-pointer ${
                                                idx === selectedOptionIdx
                                                  ? "border-caramel bg-caramel text-white font-medium"
                                                  : "border-pine/15 bg-card text-ink hover:border-pine/30"
                                              }`}
                                            >
                                              {isAr ? opt.ar : opt.en}
                                            </button>
                                          ))}
                                        </div>

                                        <button
                                          type="button"
                                          onClick={() => {
                                            handleDirectAdd(
                                              item,
                                              selectedVariant,
                                              selectedOption
                                            );
                                            setExpandedId(null);
                                          }}
                                          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-pine px-4 text-[11px] font-medium text-cream hover:bg-pine-deep transition-colors cursor-pointer ms-auto"
                                        >
                                          <Plus size={12} weight="bold" />
                                          <span>{t.menu.addToOrder}</span>
                                          <span className="font-num font-semibold">
                                            · {formatPrice(selectedVariant.price)}
                                          </span>
                                        </button>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Quick Add-ons Upsell Strip inside Coffee & Desserts */}
          {!searchQuery && (activeTab === "coffee" || activeTab === "desserts") && (
            <div className="border-t border-line bg-cream-soft/45 px-4 py-3.5 sm:px-7 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-caramel me-1">
                {isAr ? "إضافات سريعة" : "Quick Add-ons"}
              </span>
              {addons.map((addon) => {
                const v = addon.variants[0];
                const added = justAddedKey === `${addon.id}-${v.labelEn}-`;
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => handleDirectAdd(addon, v)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] transition-all cursor-pointer ${
                      added
                        ? "border-pine bg-pine text-cream"
                        : "border-pine/15 bg-card text-pine-deep hover:border-pine/35"
                    }`}
                  >
                    {added ? <Check size={11} weight="bold" /> : <Plus size={11} weight="bold" />}
                    <span>{isAr ? addon.nameAr : addon.nameEn}</span>
                    <span className="font-num font-semibold opacity-80">+{v.price}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <CupWaveBackdrop variant="section" className="opacity-85" />
    </section>
  );
}
