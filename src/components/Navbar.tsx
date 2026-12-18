"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ProductTheme } from "@/data/products";

interface NavbarProps {
  activeTheme: ProductTheme;
  isFocused: boolean;
  onResetFocus: () => void;
}

export function Navbar({ activeTheme, isFocused, onResetFocus }: NavbarProps) {
  const { totalItems, openCart } = useCart();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-colors duration-700"
      style={{
        color: activeTheme.text,
        backgroundColor: isFocused ? "transparent" : "rgba(246, 243, 236, 0.82)",
        backdropFilter: isFocused ? "none" : "blur(8px)",
        borderBottom: isFocused ? "none" : `1px solid ${activeTheme.border}`,
      }}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#rack"
          onClick={() => {
            if (isFocused) onResetFocus();
          }}
          className="flex flex-col leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          <span className="font-editorial text-lg tracking-[0.14em] sm:text-xl">
            THREAD THEORY
          </span>
          <span
            className="font-mono-label mt-1 text-[9px] uppercase tracking-[0.26em] opacity-70"
            style={{ color: activeTheme.muted }}
          >
            Wear Your Difference
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.2em] md:flex"
        >
          <a href="#rack" onClick={onResetFocus} className="transition-opacity hover:opacity-60">
            Rack
          </a>
          <a href="#collection" onClick={onResetFocus} className="transition-opacity hover:opacity-60">
            Collection
          </a>
          <a href="#featured" onClick={onResetFocus} className="transition-opacity hover:opacity-60">
            Featured
          </a>
          <a href="#lookbook" onClick={onResetFocus} className="transition-opacity hover:opacity-60">
            Lookbook
          </a>
          <a href="#story" onClick={onResetFocus} className="transition-opacity hover:opacity-60">
            Story
          </a>
        </nav>

        <button
          type="button"
          onClick={openCart}
          aria-label={`Open shopping bag with ${totalItems} items`}
          className="group inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-all hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
          style={{
            borderColor: activeTheme.border,
            backgroundColor: activeTheme.isDark
              ? "rgba(255,255,255,0.06)"
              : "rgba(22,20,18,0.04)",
          }}
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Bag</span>
          <span
            className="inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-semibold"
            style={{
              backgroundColor: activeTheme.text,
              color: activeTheme.bg,
            }}
          >
            {totalItems}
          </span>
        </button>
      </div>
    </header>
  );
}
