"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  MapPin,
  Minus,
  Motorcycle,
  NotePencil,
  PaperPlaneTilt,
  Phone,
  Plus,
  Storefront,
  User,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { CAFE } from "@/data/menu";
import { SAMANOUD_AREAS, type DeliveryArea } from "@/data/deliveryAreas";
import { DeliveryAreaSelect } from "./DeliveryAreaSelect";
import { useLanguage } from "@/context/LanguageContext";
import { formatPrice } from "@/lib/utils";
import { CupWaveDivider } from "./BrandMark";
import { getMenuItemIcon, TrayBagIcon } from "./Icons";
import type { DraftOrder } from "./MenuSection";

export type CartLine = DraftOrder & { key: string };

export function CartDrawer({
  open,
  lines,
  onClose,
  onChangeQty,
  onRemove,
  onClearCart,
}: {
  open: boolean;
  lines: CartLine[];
  onClose: () => void;
  onChangeQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearCart?: () => void;
}) {
  const { isAr, t } = useLanguage();

  const [step, setStep] = useState<"bag" | "checkout">("bag");
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [selectedArea, setSelectedArea] = useState<DeliveryArea>(SAMANOUD_AREAS[0]);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const totalCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.variant.price * line.qty, 0);
  const deliveryFee = orderType === "delivery" && lines.length > 0 ? selectedArea.fee : 0;
  const total = subtotal + deliveryFee;

  const whatsappLink = useMemo(() => {
    const body = lines
      .map((line) => {
        const name = isAr ? line.item.nameAr : line.item.nameEn;
        const opt = line.option ? (isAr ? line.option.ar : line.option.en) : "";
        const sizeLabel =
          line.item.variants.length > 1
            ? isAr
              ? line.variant.labelAr
              : line.variant.labelEn
            : "";
        const detail = [opt, sizeLabel].filter(Boolean).join(" · ");
        return `• ${name}${detail ? ` (${detail})` : ""} × ${line.qty} = ${
          line.variant.price * line.qty
        } ${t.currencyShort}`;
      })
      .join("\n");

    const areaName = isAr ? selectedArea.nameAr : selectedArea.nameEn;
    const noteLine = orderNote.trim()
      ? isAr
        ? `\n📝 ملاحظة: ${orderNote.trim()}`
        : `\n📝 Note: ${orderNote.trim()}`
      : "";

    if (orderType === "delivery") {
      let text = isAr
        ? `أهلاً Point One ☕\nطلب دليفري جديد:\n───────────────\n${body}${noteLine}\n───────────────\nالمجموع: ${subtotal} ج\nالتوصيل (${areaName}): +${deliveryFee} ج\nالإجمالي: ${total} جنيه`
        : `Hello Point One ☕\nNew Delivery Order:\n───────────────\n${body}${noteLine}\n───────────────\nSubtotal: ${subtotal} EGP\nDelivery (${areaName}): +${deliveryFee} EGP\nTotal: ${total} EGP`;

      if (customerName.trim() || customerPhone.trim() || customerAddress.trim()) {
        text += isAr ? `\n\nبيانات التوصيل:` : `\n\nDelivery Details:`;
        if (customerName.trim()) {
          text += isAr ? `\nالاسم: ${customerName.trim()}` : `\nName: ${customerName.trim()}`;
        }
        if (customerPhone.trim()) {
          text += isAr ? `\nالموبايل: ${customerPhone.trim()}` : `\nPhone: ${customerPhone.trim()}`;
        }
        text += isAr ? `\nالمنطقة: ${areaName}` : `\nArea: ${areaName}`;
        if (customerAddress.trim()) {
          text += isAr
            ? `\nالعنوان: ${customerAddress.trim()}`
            : `\nAddress: ${customerAddress.trim()}`;
        }
      }

      return `https://wa.me/${CAFE.whatsapp}?text=${encodeURIComponent(text)}`;
    }

    let text = isAr
      ? `أهلاً Point One ☕\nطلب استلام من الكافيه\n───────────────\n${body}${noteLine}\n───────────────\nالإجمالي: ${total} جنيه`
      : `Hello Point One ☕\nNew Cafe Pickup Order:\n───────────────\n${body}${noteLine}\n───────────────\nTotal: ${total} EGP`;

    if (customerName.trim() || customerPhone.trim()) {
      text += isAr ? `\n\nبيانات المستلم:` : `\n\nPickup Contact:`;
      if (customerName.trim()) {
        text += isAr ? `\nالاسم: ${customerName.trim()}` : `\nName: ${customerName.trim()}`;
      }
      if (customerPhone.trim()) {
        text += isAr ? `\nالموبايل: ${customerPhone.trim()}` : `\nPhone: ${customerPhone.trim()}`;
      }
    }

    return `https://wa.me/${CAFE.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [
    isAr,
    lines,
    orderNote,
    orderType,
    selectedArea,
    subtotal,
    deliveryFee,
    total,
    customerName,
    customerPhone,
    customerAddress,
    t.currencyShort,
  ]);

  const handleDirectOrder = () => {
    if (lines.length === 0) return;

    if (!customerPhone.trim()) {
      alert(t.cart.phoneAlert);
      return;
    }

    if (orderType === "delivery" && !customerAddress.trim()) {
      alert(t.cart.addressAlert);
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newOrderId = `PO-${randomNum}`;

    try {
      const payload = {
        id: newOrderId,
        createdAt: new Date().toISOString(),
        orderType,
        note: orderNote.trim() || null,
        customerName: customerName.trim() || "Point One Guest",
        customerPhone: customerPhone.trim(),
        customerAddress: customerAddress.trim(),
        area: orderType === "delivery" ? selectedArea : null,
        items: lines.map((line) => ({
          name: line.item.nameEn,
          variant: line.variant.labelEn,
          option: line.option?.en,
          price: line.variant.price,
          qty: line.qty,
          total: line.variant.price * line.qty,
        })),
        subtotal,
        deliveryFee,
        total,
      };
      const existing = JSON.parse(localStorage.getItem("pointone_orders") || "[]");
      localStorage.setItem("pointone_orders", JSON.stringify([payload, ...existing]));
    } catch {
      // Ignore storage errors
    }

    setOrderNumber(newOrderId);
    setOrderSuccess(true);
  };

  const handleClose = () => {
    setStep("bag");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] overflow-hidden">
          <motion.button
            type="button"
            aria-label={t.cart.close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-pine-deep/40 backdrop-blur-[2px]"
            onClick={handleClose}
          />

          <div className="fixed inset-y-0 end-0 flex pointer-events-none">
            <motion.aside
              role="dialog"
              aria-label={t.cart.title}
              initial={{ x: isAr ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? "-100%" : "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 380, mass: 0.75 }}
              className="pointer-events-auto relative flex h-full w-[84vw] max-w-sm sm:max-w-md flex-col rounded-s-[28px] border-s border-pine/15 overflow-hidden bg-cream shadow-[0_10px_40px_rgba(15,76,74,0.22)]"
              data-lenis-prevent
            >
              {/* Deep Petrol Header with Point One Cup Wave */}
              <div className="relative bg-pine text-cream px-5 pt-4 pb-6 shrink-0 select-none">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[#DDA469] font-medium">
                        {t.cart.eyebrow}
                      </span>
                      {lines.length > 0 && !orderSuccess && (
                        <span className="font-num rounded-full bg-cream/15 px-2 py-0.5 text-[10px] font-medium text-cream">
                          {step === "bag" ? "01 / 02" : "02 / 02"}
                        </span>
                      )}
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-[1.75rem] font-medium text-cream mt-0.5">
                      {orderSuccess
                        ? t.cart.successTitle
                        : step === "bag"
                        ? t.cart.step1Title
                        : t.cart.step2Title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label={t.cart.close}
                    className="grid h-8 w-8 place-items-center rounded-full border border-cream/20 bg-pine-deep/40 text-cream/85 hover:text-cream hover:border-cream/40 transition-colors cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                </div>

                <CupWaveDivider
                  tone="dark"
                  sunPosition="right"
                  className="absolute bottom-0 inset-x-0 h-5 opacity-90"
                />
              </div>

              {orderSuccess ? (
                <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-15 h-15 rounded-full bg-pine text-cream flex items-center justify-center shadow-md">
                    <CheckCircle size={32} weight="fill" />
                  </div>

                  <h3 className="font-editorial text-3xl font-medium text-pine-deep">
                    {t.cart.successTitle}
                  </h3>

                  <p className="text-xs text-ink-soft max-w-xs leading-relaxed">
                    {t.cart.successDesc}
                  </p>

                  <div className="p-4 bg-card border border-pine/15 rounded-2xl w-full max-w-xs text-center">
                    <span className="block text-[11px] text-ink-soft">{t.cart.orderRef}</span>
                    <span className="font-num text-2xl font-bold text-pine tracking-wider">
                      {orderNumber}
                    </span>
                    <span className="mt-1 block text-[11px] text-caramel">
                      {orderType === "delivery"
                        ? `${t.cart.delivery} · ${
                            isAr ? selectedArea.nameAr : selectedArea.nameEn
                          }`
                        : t.cart.pickup}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOrderSuccess(false);
                      setStep("bag");
                      if (onClearCart) onClearCart();
                      else lines.forEach((l) => onRemove(l.key));
                      onClose();
                    }}
                    className="w-full max-w-xs py-3 rounded-full bg-pine text-cream font-medium text-xs hover:bg-pine-deep transition-all cursor-pointer"
                  >
                    {t.cart.continueBtn}
                  </button>
                </div>
              ) : lines.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center px-6 space-y-3">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-cream-soft text-pine/65">
                    <TrayBagIcon size={24} />
                  </span>
                  <p className="text-ink-soft text-xs sm:text-sm max-w-[230px] leading-relaxed">
                    {t.cart.empty}
                  </p>
                </div>
              ) : step === "bag" ? (
                /* STEP 1: Clean Café Order Slip + Notes */
                <>
                  <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                    <div className="rounded-2xl border border-pine/10 bg-card/90 divide-y divide-line">
                      {lines.map((line) => {
                        const ItemIcon = getMenuItemIcon(line.item);
                        const itemTitle = isAr ? line.item.nameAr : line.item.nameEn;
                        const optLabel = line.option
                          ? isAr
                            ? line.option.ar
                            : line.option.en
                          : "";
                        const sizeLabel =
                          line.item.variants.length > 1
                            ? isAr
                              ? line.variant.labelAr
                              : line.variant.labelEn
                            : "";
                        const meta = [optLabel, sizeLabel].filter(Boolean).join(" · ");

                        return (
                          <div
                            key={line.key}
                            className="flex items-center justify-between gap-3 px-3.5 py-3"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-cream-soft/85 text-pine">
                                <ItemIcon size={15} />
                              </span>
                              <div className="min-w-0">
                                <p className="text-[13.5px] font-medium text-pine-deep truncate">
                                  {itemTitle}
                                </p>
                                <p className="text-[11px] text-ink-soft truncate">
                                  {meta ? `${meta} · ` : ""}
                                  <span className="font-num font-semibold text-pine">
                                    {formatPrice(line.variant.price * line.qty)} {t.currencyShort}
                                  </span>
                                </p>
                              </div>
                            </div>

                            {/* Compact Inline Stepper Pill */}
                            <div className="flex items-center gap-1 rounded-full border border-pine/15 bg-cream/80 p-0.5 shrink-0">
                              <button
                                type="button"
                                aria-label="Decrease"
                                onClick={() => onChangeQty(line.key, -1)}
                                className="grid h-6 w-6 place-items-center rounded-full text-pine hover:bg-cream-soft cursor-pointer"
                              >
                                <Minus size={11} weight="bold" />
                              </button>
                              <span className="font-num w-5 text-center text-xs font-semibold text-pine-deep">
                                {line.qty}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase"
                                onClick={() => onChangeQty(line.key, 1)}
                                className="grid h-6 w-6 place-items-center rounded-full text-pine hover:bg-cream-soft cursor-pointer"
                              >
                                <Plus size={11} weight="bold" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Barista / Kitchen Note */}
                    <div className="relative">
                      <textarea
                        rows={2}
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder={t.cart.notePlaceholder}
                        className="w-full resize-none rounded-2xl border border-pine/12 bg-card/80 ps-9 pe-3 py-2.5 text-xs text-ink placeholder:text-ink-soft/50 focus:outline-none focus:border-pine"
                      />
                      <NotePencil
                        size={15}
                        className="absolute top-3 start-3 text-caramel pointer-events-none"
                      />
                    </div>
                  </div>

                  {/* Step 1 Footer */}
                  <div className="border-t border-line bg-cream-soft/65 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-3 shrink-0">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-ink-soft">
                        {t.cart.subtotal} ({totalCount})
                      </span>
                      <strong className="font-num text-xl font-bold text-pine-deep">
                        {formatPrice(subtotal)} {t.currencyShort}
                      </strong>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep("checkout")}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-pine text-xs sm:text-[13px] font-medium text-cream hover:bg-pine-deep transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <span>{t.cart.continueCheckout}</span>
                      {isAr ? (
                        <ArrowLeft size={14} weight="bold" />
                      ) : (
                        <ArrowRight size={14} weight="bold" />
                      )}
                    </button>
                  </div>
                </>
              ) : (
                /* STEP 2: Fulfillment Mode & Contact */
                <>
                  <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                    <button
                      type="button"
                      onClick={() => setStep("bag")}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-pine hover:underline cursor-pointer"
                    >
                      {isAr ? (
                        <ArrowRight size={13} weight="bold" />
                      ) : (
                        <ArrowLeft size={13} weight="bold" />
                      )}
                      <span>{t.cart.backToBag}</span>
                    </button>

                    {/* 2 Visual Fulfillment Cards */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setOrderType("delivery")}
                        className={`rounded-2xl border p-3 text-start transition-all cursor-pointer ${
                          orderType === "delivery"
                            ? "border-pine bg-pine text-cream shadow-xs"
                            : "border-pine/12 bg-card/85 text-ink hover:border-pine/30"
                        }`}
                      >
                        <Motorcycle
                          size={19}
                          weight={orderType === "delivery" ? "fill" : "regular"}
                          className={orderType === "delivery" ? "text-[#DDA469]" : "text-pine"}
                        />
                        <span className="mt-2 block text-xs font-semibold">
                          {t.cart.delivery}
                        </span>
                        <span
                          className={`mt-0.5 block text-[10px] ${
                            orderType === "delivery" ? "text-cream/75" : "text-ink-soft"
                          }`}
                        >
                          {t.cart.deliveryBadge}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setOrderType("pickup")}
                        className={`rounded-2xl border p-3 text-start transition-all cursor-pointer ${
                          orderType === "pickup"
                            ? "border-pine bg-pine text-cream shadow-xs"
                            : "border-pine/12 bg-card/85 text-ink hover:border-pine/30"
                        }`}
                      >
                        <Storefront
                          size={19}
                          weight={orderType === "pickup" ? "fill" : "regular"}
                          className={orderType === "pickup" ? "text-[#DDA469]" : "text-pine"}
                        />
                        <span className="mt-2 block text-xs font-semibold">
                          {t.cart.pickup}
                        </span>
                        <span
                          className={`mt-0.5 block text-[10px] ${
                            orderType === "pickup" ? "text-cream/75" : "text-ink-soft"
                          }`}
                        >
                          {t.cart.pickupReadyTag}
                        </span>
                      </button>
                    </div>

                    {orderType === "pickup" && (
                      <div className="rounded-2xl border border-pine/12 bg-card/85 p-3.5 text-xs text-ink-soft leading-relaxed">
                        <span className="font-semibold text-pine-deep block">
                          {t.cart.pickupLocation}
                        </span>
                        <span className="text-[11px]">{t.cart.pickupNote}</span>
                      </div>
                    )}

                    {/* Contact / Delivery Form */}
                    <div className="space-y-2.5">
                      <div className="relative">
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder={t.cart.namePlaceholder}
                          className="w-full bg-card border border-pine/15 rounded-xl py-2.5 ps-9 pe-3 text-xs text-ink placeholder:text-ink-soft/50 focus:outline-none focus:border-pine"
                        />
                        <User
                          size={14}
                          className="absolute top-1/2 -translate-y-1/2 start-3 text-caramel pointer-events-none"
                        />
                      </div>

                      <div className="relative">
                        <input
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder={t.cart.phonePlaceholder}
                          className="w-full bg-card border border-pine/15 rounded-xl py-2.5 ps-9 pe-3 text-xs text-ink placeholder:text-ink-soft/50 focus:outline-none focus:border-pine"
                        />
                        <Phone
                          size={14}
                          className="absolute top-1/2 -translate-y-1/2 start-3 text-caramel pointer-events-none"
                        />
                      </div>

                      {orderType === "delivery" && (
                        <>
                          <DeliveryAreaSelect
                            selectedArea={selectedArea}
                            onSelectArea={setSelectedArea}
                          />

                          <div className="relative">
                            <input
                              type="text"
                              value={customerAddress}
                              onChange={(e) => setCustomerAddress(e.target.value)}
                              placeholder={t.cart.addressPlaceholder}
                              className="w-full bg-card border border-pine/15 rounded-xl py-2.5 ps-9 pe-3 text-xs text-ink placeholder:text-ink-soft/50 focus:outline-none focus:border-pine"
                            />
                            <MapPin
                              size={14}
                              className="absolute top-1/2 -translate-y-1/2 start-3 text-caramel pointer-events-none"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Step 2 Footer: Clean Receipt Summary & Send */}
                  <div className="border-t border-line bg-cream-soft/75 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-3 shrink-0">
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center justify-between text-ink-soft">
                        <span>{t.cart.subtotal}</span>
                        <span className="font-num font-medium text-pine-deep">
                          {formatPrice(subtotal)} {t.currencyShort}
                        </span>
                      </div>

                      {orderType === "delivery" && (
                        <div className="flex items-center justify-between text-ink-soft">
                          <span>{t.cart.deliveryFee}</span>
                          <span className="font-num font-medium text-pine">
                            +{deliveryFee} {t.currencyShort}
                          </span>
                        </div>
                      )}

                      <div className="flex items-baseline justify-between border-t border-line pt-2 mt-1">
                        <span className="font-semibold text-pine-deep">{t.cart.total}</span>
                        <strong className="font-num text-xl font-bold text-pine-deep">
                          {formatPrice(total)} {t.currencyShort}
                        </strong>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-pine hover:bg-pine-deep text-cream text-xs font-medium transition-all active:scale-[0.98]"
                      >
                        <WhatsappLogo size={17} weight="fill" className="text-[#4ADE80]" />
                        <span>{t.cart.whatsappBtn}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleDirectOrder}
                        className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-pine/20 bg-card/85 hover:bg-card text-pine-deep text-xs font-medium transition-colors cursor-pointer"
                      >
                        <PaperPlaneTilt size={14} weight="bold" />
                        <span>{t.cart.confirmBtn}</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </motion.aside>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
