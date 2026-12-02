import React from "react";
import type { MenuItem } from "@/data/menu";

type IconProps = { size?: number; className?: string };

export function TrayBagIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5.5 8.5h13l1 11a1.5 1.5 0 0 1-1.5 1.5h-12a1.5 1.5 0 0 1-1.5-1.5l1-11Z" />
      <path d="M8.5 8.5V6.5a3.5 3.5 0 0 1 7 0v2" />
      <path d="M9.5 13.5c.8.8 1.6 1.2 2.5 1.2s1.7-.4 2.5-1.2" />
    </svg>
  );
}

export function SearchThinIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

export function CatCoffeeIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-5Z" />
      <path d="M16 11.2h2.2a2.1 2.1 0 0 1 0 4.2H16" />
      <path d="M8.5 6.5c0-1 .9-1.5.9-2.5" />
      <path d="M12.5 6.5c0-1 .9-1.5.9-2.5" />
    </svg>
  );
}

export function CatColdIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 9h10l-1.2 11a1.5 1.5 0 0 1-1.5 1.3H9.7A1.5 1.5 0 0 1 8.2 20L7 9Z" />
      <path d="M6.5 9a5.5 5.5 0 0 1 11 0" />
      <path d="m12 9 2.2-5.5 2-.5" />
      <path d="M9.5 14h5" />
    </svg>
  );
}

export function CatJuiceIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7.5 8.5h9l-1 11a1.5 1.5 0 0 1-1.5 1.4h-4a1.5 1.5 0 0 1-1.5-1.4l-1-11Z" />
      <path d="M15.5 8.5a3 3 0 1 0-4.2-3.5" />
      <path d="M11 8.5V4l-2.5-1" />
      <path d="M8.5 14c2-1 4 1 7 0" />
    </svg>
  );
}

export function CatBakeryIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4.5 14.5c0-3.5 3.4-6.5 7.5-6.5s7.5 3 7.5 6.5c0 1.4-.9 2.5-2.2 2.5H6.7c-1.3 0-2.2-1.1-2.2-2.5Z" />
      <path d="M9.5 8.5 8.5 17" />
      <path d="M14.5 8.5 15.5 17" />
      <path d="M12 8v9" />
    </svg>
  );
}

export function CatDessertIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4.5 12.5 14.5 7l4.5 5.5v6.5h-14.5v-6.5Z" />
      <path d="M4.5 12.5h14.5" />
      <path d="M4.5 15.8c2.2 0 2.5 1 4.8 1s2.5-1 4.8-1 2.6 1 4.9 1" />
      <circle cx="14" cy="5.5" r="1.3" />
    </svg>
  );
}

export function CatTeaIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 11h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4Z" />
      <path d="M16 12h2a2 2 0 0 1 0 4h-2" />
      <path d="M10.5 11V7.5" />
      <path d="M10.5 7.5c2 0 3.5-1.5 3.5-3.5-2 0-3.5 1.5-3.5 3.5Z" />
    </svg>
  );
}

// ---------- Item-specific minimalist icons ----------

function TurkishPotIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 9h7l1.5 10.5a1 1 0 0 1-1 1.1H6.5a1 1 0 0 1-1-1.1L7 9Z" />
      <path d="M14.5 12.5 21 9.5" />
      <path d="M8.5 5.5c0-1 .8-1.5.8-2.5" />
      <path d="M11.8 5.5c0-1 .8-1.5.8-2.5" />
    </svg>
  );
}

function AffogatoIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6.5 11h11l-1.5 8.5a1.5 1.5 0 0 1-1.5 1.2H9.5A1.5 1.5 0 0 1 8 19.5L6.5 11Z" />
      <path d="M8 11a4 4 0 0 1 8 0" />
      <path d="M12 3.5v3" />
    </svg>
  );
}

function LatteCupIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5.5 9.5h10v6a4.5 4.5 0 0 1-4.5 4.5h-1a4.5 4.5 0 0 1-4.5-4.5v-6Z" />
      <path d="M15.5 11h2a2 2 0 0 1 0 4h-2" />
      <path d="M8.5 13.5c.8-.9 2-.9 2 0s1.2.9 2 0" />
    </svg>
  );
}

function CocoaCupIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 10.5h10v5a4.5 4.5 0 0 1-4.5 4.5h-1A4.5 4.5 0 0 1 6 15.5v-5Z" />
      <path d="M16 12h1.8a1.8 1.8 0 0 1 0 3.6H16" />
      <rect x="7.5" y="7" width="3" height="2.5" rx="0.6" />
      <rect x="11.5" y="7" width="3" height="2.5" rx="0.6" />
    </svg>
  );
}

function MilkshakeIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8 9.5h8l-1.5 10.5H9.5L8 9.5Z" />
      <path d="M7.5 9.5a4.5 4.5 0 0 1 9 0" />
      <path d="m14.5 5 2-2" />
      <circle cx="12" cy="4.2" r="1.2" />
    </svg>
  );
}

function SparkleMixIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7.5 7.5h9l-1 12.5h-7l-1-12.5Z" />
      <path d="M14.5 7.5 17 3.5" />
      <circle cx="10.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="13.5" cy="15.5" r="0.8" fill="currentColor" stroke="none" />
      <path d="M9.5 16.5c1.5-.8 3.5.8 5 0" />
    </svg>
  );
}

function SmoothieIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7.5 9h9l-1.2 11H8.7L7.5 9Z" />
      <path d="M7 9a5 5 0 0 1 10 0" />
      <path d="M12 4v5" />
      <path d="M8.5 14.5c2 1 5-1 7 0" />
    </svg>
  );
}

function DonutIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M4.5 10.5c1.5 1.5 3 0 4.5 1" />
      <path d="M15 11.5c1.5 1 3-.5 4.5.8" />
    </svg>
  );
}

function PancakeStackIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <ellipse cx="12" cy="17" rx="7.5" ry="2.2" />
      <ellipse cx="12" cy="13.2" rx="7.2" ry="2.1" />
      <ellipse cx="12" cy="9.4" rx="6.8" ry="2" />
      <rect x="10.2" y="5.5" width="3.6" height="2" rx="0.6" />
    </svg>
  );
}

function WaffleIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" />
      <path d="M9.5 4.5v15" />
      <path d="M14.5 4.5v15" />
      <path d="M4.5 9.5h15" />
      <path d="M4.5 14.5h15" />
    </svg>
  );
}

function MoltenIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 17.5h14" />
      <path d="M6.5 17.5c0-4.2 2.4-7.5 5.5-7.5s5.5 3.3 5.5 7.5" />
      <path d="M9.5 10.5c.8 1.8 1.5 2.5 2.5 2.5s1.7-.7 2.5-2.5" />
      <path d="M12 6.5V4.5" />
    </svg>
  );
}

function CanSodaIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8 5.5h8l1 2.2v10.8l-1 2H8l-1-2V7.7l1-2.2Z" />
      <path d="M7 8.5h10" />
      <path d="M10.5 13h3" />
    </svg>
  );
}

function WaterDropIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3.5s6 6.8 6 11a6 6 0 1 1-12 0c0-4.2 6-11 6-11Z" />
      <path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  );
}

function AddonSparkIcon({ size = 15, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v16" />
      <path d="M4 12h16" />
      <circle cx="12" cy="12" r="7.5" strokeDasharray="2 3" />
    </svg>
  );
}

export function getMenuItemIcon(item: MenuItem): React.ComponentType<IconProps> {
  const id = item.id;
  const group = item.groupEn;

  if (id === "water") return WaterDropIcon;
  if (id.startsWith("donut")) return DonutIcon;
  if (id.includes("affogato")) return AffogatoIcon;
  if (id.includes("molten") || id === "profiterole" || id === "cookie-pie") return MoltenIcon;
  if (id === "ice-tea") return SparkleMixIcon;

  switch (group) {
    case "Espresso":
      return CatCoffeeIcon;
    case "Turkish Coffee":
      return TurkishPotIcon;
    case "Hot & Iced Coffee":
      return LatteCupIcon;
    case "Chocolate":
      return CocoaCupIcon;
    case "Frappe":
      return CatColdIcon;
    case "Milkshake":
      return MilkshakeIcon;
    case "Fresh Juice":
      return CatJuiceIcon;
    case "Mixes":
      return SparkleMixIcon;
    case "Smoothies":
      return SmoothieIcon;
    case "Croissants":
    case "Sweet Croissants":
      return CatBakeryIcon;
    case "Delights":
      return CatDessertIcon;
    case "Mini Pancake":
      return PancakeStackIcon;
    case "Waffle":
      return WaffleIcon;
    case "Uncoffee Drinks":
      return CatTeaIcon;
    case "Soft Drinks":
      return CanSodaIcon;
    case "Add-ons":
      return AddonSparkIcon;
    default:
      return CatCoffeeIcon;
  }
}
