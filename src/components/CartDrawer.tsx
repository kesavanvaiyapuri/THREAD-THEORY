"use client";

import React, { useState } from "react";
import { X, Plus, Minus, Trash2, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, clearCart, subtotal } = useCart();
  const [demoCheckedOut, setDemoCheckedOut] = useState(false);

  if (!isOpen) return null;

  const handleDemoCheckout = () => {
    setDemoCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setDemoCheckedOut(false);
    }, 2600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F6F3EC] text-[#161412] shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
          <div>
            <h2 className="font-editorial text-2xl tracking-tight">Your Bag</h2>
            <p className="font-mono-label mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#6A645B]">
              Demo Storefront · Local Persistence
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="rounded-full p-2 transition-colors hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {demoCheckedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="mb-3 h-10 w-10 text-emerald-800" />
              <p className="font-editorial text-2xl">Demo Order Simulated</p>
              <p className="mt-2 max-w-xs text-sm text-[#6A645B]">
                Checkout is a storefront demo. Connect Stripe or Shopify to process live payments.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-editorial text-2xl">Your bag is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#6A645B]">
                Explore the interactive clothing rack or collection grid to select a garment and size.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-black/10">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-5">
                  <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-md bg-[#EDE8DC] p-1.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-medium leading-snug">{item.name}</h3>
                        <p className="mt-0.5 text-xs text-[#6A645B]">
                          Size {item.size} · {formatPrice(item.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name} size ${item.size}`}
                        className="rounded p-1 text-[#6A645B] transition-colors hover:bg-black/5 hover:text-[#161412]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-black/15">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1.5 hover:bg-black/5"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1.5 hover:bg-black/5"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !demoCheckedOut && (
          <div className="border-t border-black/10 bg-[#EFEAE0] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6A645B]">Subtotal (Demo Pricing)</span>
              <span className="font-editorial text-xl">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-[11px] text-[#6A645B]">
              Demo checkout — no real payment or order fulfillment is active yet.
            </p>
            <button
              type="button"
              onClick={handleDemoCheckout}
              className="mt-4 w-full rounded-full bg-[#161412] py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F6F3EC] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              Demo Checkout · {formatPrice(subtotal)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
