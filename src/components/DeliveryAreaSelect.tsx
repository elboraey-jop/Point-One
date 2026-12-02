"use client";

import React, { useEffect, useRef, useState } from "react";
import { SAMANOUD_AREAS, type DeliveryArea } from "@/data/deliveryAreas";
import { useLanguage } from "@/context/LanguageContext";
import { Buildings, CaretDown, Check, HouseLine, MapPin } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";

interface DeliveryAreaSelectProps {
  selectedArea: DeliveryArea;
  onSelectArea: (area: DeliveryArea) => void;
}

export function DeliveryAreaSelect({
  selectedArea,
  onSelectArea,
}: DeliveryAreaSelectProps) {
  const { isAr, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const cityArea = SAMANOUD_AREAS.find((a) => a.type === "city");
  const villageAreas = SAMANOUD_AREAS.filter((a) => a.type === "village");

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full bg-card border border-pine/15 hover:border-pine/35 rounded-xl py-2 px-3 flex items-center justify-between text-xs transition-all focus:outline-none focus:border-pine cursor-pointer"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          <MapPin size={14} weight="fill" className="text-caramel shrink-0" />
          <span className="font-medium text-pine-deep truncate">
            {isAr ? selectedArea.nameAr : selectedArea.nameEn}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="px-2 py-0.5 rounded-full bg-cream-soft text-pine border border-pine/15 font-semibold text-[10px] font-num">
            {selectedArea.fee} {t.currencyShort}
          </span>
          <CaretDown
            size={12}
            className={`text-ink-soft transition-transform duration-200 ${
              isOpen ? "rotate-180 text-pine" : ""
            }`}
          />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute bottom-full mb-1.5 inset-x-0 z-50 bg-cream border border-pine/20 rounded-2xl shadow-xl overflow-hidden max-h-[240px] flex flex-col"
          >
            <div className="px-3 py-2 border-b border-line bg-cream-soft/75 flex items-center justify-between text-[11px] font-semibold text-pine-deep">
              <span>{t.cart.selectAreaTitle}</span>
              <span className="text-[10px] text-pine/80 bg-card px-2 py-0.5 rounded-full border border-pine/10">
                {t.cart.deliveryBadge}
              </span>
            </div>

            <div className="overflow-y-auto p-1.5 space-y-1 overscroll-contain flex-1">
              {cityArea && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectArea(cityArea);
                    setIsOpen(false);
                  }}
                  className={`w-full px-3 py-2 rounded-xl flex items-center justify-between text-xs transition-all cursor-pointer ${
                    selectedArea.id === cityArea.id
                      ? "bg-pine text-cream font-semibold"
                      : "hover:bg-cream-soft text-ink"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Buildings
                      size={14}
                      weight="fill"
                      className={selectedArea.id === cityArea.id ? "text-caramel" : "text-pine/70"}
                    />
                    <span>{isAr ? cityArea.nameAr : cityArea.nameEn}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-num text-[11px] font-semibold">
                      {cityArea.fee} {t.currencyShort}
                    </span>
                    {selectedArea.id === cityArea.id && <Check size={12} weight="bold" />}
                  </div>
                </button>
              )}

              <div className="px-2.5 pt-2 pb-1 text-[10px] font-medium text-ink-soft uppercase tracking-wider flex items-center justify-between">
                <span>{t.cart.villagesLabel}</span>
                <span className="font-num">30 {t.currencyShort}</span>
              </div>

              {villageAreas.map((area) => {
                const isSelected = selectedArea.id === area.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => {
                      onSelectArea(area);
                      setIsOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 rounded-xl flex items-center justify-between text-xs transition-all cursor-pointer ${
                      isSelected
                        ? "bg-pine text-cream font-semibold"
                        : "hover:bg-cream-soft text-ink"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <HouseLine
                        size={13}
                        className={isSelected ? "text-caramel" : "text-pine/60"}
                      />
                      <span>{isAr ? area.nameAr : area.nameEn}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-num text-[11px]">{area.fee} {t.currencyShort}</span>
                      {isSelected && <Check size={12} weight="bold" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
