"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PRODUCTS, SHIRT_SIZES, ShirtSize, formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface StorefrontSectionsProps {
  onSelectForRack: (id: string) => void;
}

export function StorefrontSections({ onSelectForRack }: StorefrontSectionsProps) {
  const { addItem } = useCart();
  const featured = PRODUCTS.find((p) => p.featured) ?? PRODUCTS[1];

  const [featSize, setFeatSize] = useState<ShirtSize | null>("M");
  const [featErr, setFeatErr] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleFeaturedAdd = () => {
    const res = addItem(featured, featSize, 1);
    if (!res.ok) {
      setFeatErr(res.error ?? "Select a size");
      return;
    }
    setFeatErr(null);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      {/* Featured Drop */}
      <section
        id="featured"
        className="border-t border-black/10 bg-[#35101C] text-[#F8F0EB]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#DFAC6D]">
              Featured Drop · Limited Run
            </p>
            <h2 className="font-editorial mt-3 text-4xl leading-tight sm:text-5xl">
              {featured.name}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D8BCC3]">
              {featured.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {SHIRT_SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    setFeatSize(sz);
                    setFeatErr(null);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs tracking-[0.14em] transition-colors ${
                    featSize === sz
                      ? "border-[#F8F0EB] bg-[#F8F0EB] text-[#35101C]"
                      : "border-white/20 text-[#F8F0EB] hover:border-white/50"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
            {featErr && <p className="mt-2 text-xs text-[#DFAC6D]">{featErr}</p>}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleFeaturedAdd}
                className="rounded-full bg-[#F8F0EB] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#35101C] transition-opacity hover:opacity-90"
              >
                Add to Bag · {formatPrice(featured.price)}
              </button>
              <button
                type="button"
                onClick={() => onSelectForRack(featured.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F8F0EB] hover:bg-white/10"
              >
                Inspect on Rack
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <div className="flex flex-col items-center rounded-2xl bg-[#491828] p-5">
              <img
                src={featured.frontImage}
                alt={`${featured.name} front`}
                className="aspect-[4/5] w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]"
              />
              <span className="font-mono-label mt-3 text-[10px] uppercase tracking-[0.22em] text-[#D8BCC3]">
                Front · Chain-Stitch Crest
              </span>
            </div>
            <div className="flex flex-col items-center rounded-2xl bg-[#491828] p-5">
              <img
                src={featured.backImage}
                alt={`${featured.name} back`}
                className="aspect-[4/5] w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]"
              />
              <span className="font-mono-label mt-3 text-[10px] uppercase tracking-[0.22em] text-[#D8BCC3]">
                Back · Full Script Emblem
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Lookbook */}
      <section
        id="lookbook"
        className="mx-auto max-w-[1440px] border-t border-black/10 px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#6A645B]">
              Editorial Lookbook · Studio Plates
            </p>
            <h2 className="font-editorial mt-2 text-3xl sm:text-5xl">
              Front & Reverse Studies
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#6A645B]">
            Studio garment diptychs highlighting textile weight, collar architecture, and reverse
            tailoring. (On-model campaign plates await Higgsfield credentials / image quota.)
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PRODUCTS.map((product, i) => (
            <div
              key={product.id}
              onClick={() => onSelectForRack(product.id)}
              className="group cursor-pointer overflow-hidden border border-black/10 transition-colors hover:border-black/30"
              style={{ backgroundColor: product.theme.bg, color: product.theme.text }}
            >
              <div className="grid grid-cols-2 gap-2 p-6 sm:p-8">
                <img
                  src={product.frontImage}
                  alt={`${product.name} editorial front`}
                  className="aspect-[4/5] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <img
                  src={product.backImage}
                  alt={`${product.name} editorial back`}
                  className="aspect-[4/5] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div
                className="flex items-center justify-between border-t px-6 py-4"
                style={{ borderColor: product.theme.border }}
              >
                <div>
                  <span
                    className="font-mono-label text-[10px] uppercase tracking-[0.22em]"
                    style={{ color: product.theme.accent }}
                  >
                    Plate 0{i + 1} · {product.origin}
                  </span>
                  <p className="mt-1 text-sm font-medium">{product.lookbookCaption}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Story */}
      <section
        id="story"
        className="border-t border-black/10 bg-[#EDE8DC] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#6A645B]">
              Philosophy
            </p>
            <h2 className="font-editorial mt-2 text-3xl leading-tight sm:text-5xl">
              Wear Your Difference.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-[#46413B] md:col-span-7 sm:text-base">
            <p>
              THREAD THEORY is built around six deliberate shirting archetypes—each milled from
              traceable natural fibers and finished with architectural restraint. From 310 GSM
              Portuguese jersey to Normandy slub flax and Kyoto woodblock rayon, every seam is
              considered from both front and back.
            </p>
            <p>
              Rather than hiding garments inside flat thumbnails, our digital showroom suspends
              every piece on a brushed chrome rail so you can examine drape, turn each silhouette,
              and experience its palette firsthand.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter & Footer */}
      <footer className="border-t border-black/10 bg-[#F6F3EC] px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-editorial text-2xl tracking-[0.1em]">THREAD THEORY</p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#6A645B]">
              Interactive fashion showroom & digital wardrobe. Demo storefront — checkout and
              newsletter are simulated locally until live integrations are configured.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#6A645B]">
              Demo Newsletter
            </p>
            {subscribed ? (
              <div className="mt-3 flex items-center gap-2 text-sm text-emerald-900">
                <CheckCircle2 className="h-4 w-4" />
                <span>Demo signup recorded locally. No emails are sent.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Email address for demo newsletter"
                  className="w-full rounded-full border border-black/20 bg-white/70 px-4 py-2.5 text-xs focus:border-black focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#161412] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EC] hover:opacity-90"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-col gap-2 text-xs uppercase tracking-[0.18em] text-[#6A645B] lg:col-span-3 lg:items-end">
            <a href="#rack" className="hover:text-[#161412]">
              Interactive Rack
            </a>
            <a href="#collection" className="hover:text-[#161412]">
              Collection
            </a>
            <a href="#featured" className="hover:text-[#161412]">
              Featured Drop
            </a>
            <a href="#lookbook" className="hover:text-[#161412]">
              Lookbook
            </a>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1440px] flex-col justify-between gap-2 border-t border-black/10 pt-6 text-[11px] text-[#6A645B] sm:flex-row">
          <span>© {new Date().getFullYear()} THREAD THEORY · Wear Your Difference</span>
          <span>Demo Pricing · LocalStorage Bag · No Live Payment Processing</span>
        </div>
      </footer>
    </>
  );
}
