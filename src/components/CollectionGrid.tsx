"use client";

import React, { useState } from "react";
import { RotateCw, ShoppingBag } from "lucide-react";
import { PRODUCTS, Product, SHIRT_SIZES, ShirtSize, formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface CollectionGridProps {
  onSelectForRack: (id: string) => void;
}

function CollectionCard({
  product,
  onSelectForRack,
}: {
  product: Product;
  onSelectForRack: (id: string) => void;
}) {
  const { addItem } = useCart();
  const [flipped, setFlipped] = useState(false);
  const [size, setSize] = useState<ShirtSize | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleQuickAdd = () => {
    const res = addItem(product, size, 1);
    if (!res.ok) {
      setError("Pick size XS–XL");
      return;
    }
    setError(null);
  };

  return (
    <article className="group flex flex-col border border-black/10 bg-[#FAF8F3] p-5 transition-colors hover:border-black/25">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#6A645B]">
        <span>{product.category}</span>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-label={`Flip ${product.name} to ${flipped ? "front" : "back"} view`}
          className="inline-flex items-center gap-1 rounded-full border border-black/15 px-2.5 py-1 text-[10px] text-[#161412] hover:bg-black/5"
        >
          <RotateCw className="h-2.5 w-2.5" />
          {flipped ? "Back" : "Front"}
        </button>
      </div>

      <div
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        onClick={() => onSelectForRack(product.id)}
        className="garment-flip-scene relative my-4 aspect-[4/5] w-full cursor-pointer"
      >
        <div
          className="garment-flip-card relative h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
        >
          <div className="garment-face absolute inset-0 flex items-center justify-center p-2">
            <img
              src={product.frontImage}
              alt={`${product.name} front`}
              className="h-full w-full object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.08)]"
            />
          </div>
          <div className="garment-face garment-face-back absolute inset-0 flex items-center justify-center p-2">
            <img
              src={product.backImage}
              alt={`${product.name} back`}
              className="h-full w-full object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.08)]"
            />
          </div>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-editorial text-xl leading-snug">{product.name}</h3>
          <p className="mt-0.5 text-xs text-[#6A645B]">{product.subtitle}</p>
        </div>
        <span className="text-sm font-medium">{formatPrice(product.price)}</span>
      </div>

      {/* Quick Size + Quick Add */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {SHIRT_SIZES.map((sz) => {
          const active = size === sz;
          return (
            <button
              key={sz}
              type="button"
              onClick={() => {
                setSize(sz);
                setError(null);
              }}
              aria-pressed={active}
              className={`rounded-full border px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] transition-colors ${
                active
                  ? "border-[#161412] bg-[#161412] text-[#F6F3EC]"
                  : "border-black/15 text-[#161412] hover:border-black/40"
              }`}
            >
              {sz}
            </button>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-[11px] font-medium text-[#9B2C2C]">
          {error}
        </p>
      )}

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={handleQuickAdd}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#161412] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EC] transition-opacity hover:opacity-90"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Quick Add
        </button>
        <button
          type="button"
          onClick={() => onSelectForRack(product.id)}
          className="rounded-full border border-black/20 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#161412] transition-colors hover:bg-black/5"
        >
          Focus
        </button>
      </div>
    </article>
  );
}

export function CollectionGrid({ onSelectForRack }: CollectionGridProps) {
  return (
    <section
      id="collection"
      className="mx-auto max-w-[1440px] border-t border-black/10 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#6A645B]">
            Archive 01 · Six Silhouettes
          </p>
          <h2 className="font-editorial mt-2 text-3xl sm:text-5xl">
            The Shirt Collection
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#6A645B]">
          Hover any garment to inspect its reverse tailoring, select a size for quick add, or open
          it on the interactive studio rack.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product) => (
          <CollectionCard
            key={product.id}
            product={product}
            onSelectForRack={onSelectForRack}
          />
        ))}
      </div>
    </section>
  );
}
