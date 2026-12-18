"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  RotateCw,
  Ruler,
  ShoppingBag,
} from "lucide-react";
import {
  PRODUCTS,
  Product,
  ProductTheme,
  SHIRT_SIZES,
  ShirtSize,
  STUDIO_THEME,
  formatPrice,
} from "@/data/products";
import { useCart } from "@/context/CartContext";

interface InteractiveRackHeroProps {
  focusedId: string | null;
  onFocusChange: (id: string | null) => void;
  onOpenSizeGuide: () => void;
}

export function InteractiveRackHero({
  focusedId,
  onFocusChange,
  onOpenSizeGuide,
}: InteractiveRackHeroProps) {
  const { addItem } = useCart();

  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flipRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [selectedSize, setSelectedSize] = useState<ShirtSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Drag / momentum state in refs for 60fps animation
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const swayRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragDistanceRef = useRef(0);
  const lastXRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const boundsRef = useRef({ min: -600, max: 0, step: 280 });
  const prefersReducedMotionRef = useRef(false);

  const focusedProduct: Product | null =
    PRODUCTS.find((p) => p.id === focusedId) ?? null;
  const activeTheme: ProductTheme = focusedProduct
    ? focusedProduct.theme
    : STUDIO_THEME;

  // Preload front & back images for instant flips
  useEffect(() => {
    PRODUCTS.forEach((product) => {
      const f = new window.Image();
      f.src = product.frontImage;
      const b = new window.Image();
      b.src = product.backImage;
    });
  }, []);

  // Compute responsive rack bounds and center initial offset
  const updateBounds = useCallback(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    const stageW = stage.clientWidth;
    const trackW = track.scrollWidth;
    const overflow = Math.max(0, trackW - stageW);
    const pad = stageW < 640 ? 24 : 80;
    boundsRef.current = {
      min: -(overflow + pad),
      max: pad,
      step: stageW < 640 ? 210 : 290,
    };
    if (offsetRef.current === 0 && overflow > 0) {
      // Center rack initially
      offsetRef.current = -overflow / 2;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
    }
  }, []);

  useEffect(() => {
    prefersReducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, [updateBounds]);

  // Staggered GSAP intro for rail, hangers, and shirts
  useEffect(() => {
    if (prefersReducedMotionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(railRef.current, {
        scaleX: 0.75,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
      });
      const cards = cardRefs.current.filter(Boolean);
      gsap.from(cards, {
        y: -24,
        opacity: 0,
        rotationZ: -1.5,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, stageRef);
    return () => ctx.revert();
  }, []);

  // Apply track transform & hanger-anchored sway
  const applyTrackTransform = useCallback((x: number, swayDeg: number) => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
    }
    if (!prefersReducedMotionRef.current) {
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const phase = (idx % 2 === 0 ? 1 : 0.85) * swayDeg;
        el.style.transform = `rotateZ(${phase.toFixed(2)}deg)`;
      });
    }
  }, []);

  // Momentum & sway settle loop
  const startMomentumLoop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const tick = () => {
      if (!isDraggingRef.current) {
        offsetRef.current += velocityRef.current;
        velocityRef.current *= 0.92;

        // Clamp within bounds with soft stop
        if (offsetRef.current < boundsRef.current.min) {
          offsetRef.current = boundsRef.current.min;
          velocityRef.current = 0;
        } else if (offsetRef.current > boundsRef.current.max) {
          offsetRef.current = boundsRef.current.max;
          velocityRef.current = 0;
        }

        // Smoothly settle sway back to 0
        const targetSway = Math.max(-4.5, Math.min(4.5, velocityRef.current * 0.18));
        swayRef.current += (targetSway - swayRef.current) * 0.15;
      }

      applyTrackTransform(offsetRef.current, swayRef.current);

      if (
        isDraggingRef.current ||
        Math.abs(velocityRef.current) > 0.15 ||
        Math.abs(swayRef.current) > 0.05
      ) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        swayRef.current = 0;
        applyTrackTransform(offsetRef.current, 0);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [applyTrackTransform]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Pointer drag handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (focusedId) return;
    // Ignore if clicking a button inside card
    if ((e.target as HTMLElement).closest("button")) return;
    isDraggingRef.current = true;
    dragDistanceRef.current = 0;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    startMomentumLoop();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || focusedId) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    dragDistanceRef.current += Math.abs(dx);
    if (dragDistanceRef.current > 6) {
      try {
        if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }
      } catch {
        // Ignore if pointer already released
      }
    }
    velocityRef.current = dx;

    const next = offsetRef.current + dx;
    offsetRef.current = Math.max(
      boundsRef.current.min,
      Math.min(boundsRef.current.max, next)
    );
    swayRef.current = Math.max(-4.5, Math.min(4.5, -dx * 0.22));
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
  };

  // Arrow navigation
  const nudgeRack = useCallback(
    (direction: -1 | 1) => {
      if (focusedId) return;
      const target = Math.max(
        boundsRef.current.min,
        Math.min(
          boundsRef.current.max,
          offsetRef.current + direction * boundsRef.current.step
        )
      );
      const state = { x: offsetRef.current };
      gsap.to(state, {
        x: target,
        duration: prefersReducedMotionRef.current ? 0.01 : 0.6,
        ease: "power3.out",
        onUpdate: () => {
          offsetRef.current = state.x;
          applyTrackTransform(state.x, direction * 1.4);
        },
        onComplete: () => {
          applyTrackTransform(target, 0);
        },
      });
    },
    [focusedId, applyTrackTransform]
  );

  // Two-sided perspective flip animation
  const setCardFlipped = useCallback((idx: number, id: string, flip: boolean) => {
    setFlippedIds((prev) => ({ ...prev, [id]: flip }));
    const el = flipRefs.current[idx];
    if (!el) return;
    gsap.to(el, {
      rotateY: flip ? 180 : 0,
      duration: prefersReducedMotionRef.current ? 0.01 : 0.58,
      ease: "power2.out",
    });
  }, []);

  // Open product focus
  const openFocus = useCallback(
    (product: Product) => {
      if (dragDistanceRef.current >= 8) return;
      setSelectedSize(null);
      setQuantity(1);
      setSizeError(null);
      setAddedFeedback(false);
      onFocusChange(product.id);
    },
    [onFocusChange]
  );

  const closeFocus = useCallback(() => {
    onFocusChange(null);
    // Restore rack transform on return
    requestAnimationFrame(() => {
      applyTrackTransform(offsetRef.current, 0);
    });
  }, [onFocusChange, applyTrackTransform]);

  // Keyboard support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focusedId) {
        closeFocus();
      } else if (!focusedId && e.key === "ArrowLeft") {
        nudgeRack(1);
      } else if (!focusedId && e.key === "ArrowRight") {
        nudgeRack(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [focusedId, closeFocus, nudgeRack]);

  const handleAddFocusedToBag = () => {
    if (!focusedProduct) return;
    const res = addItem(focusedProduct, selectedSize, quantity);
    if (!res.ok) {
      setSizeError(res.error ?? "Please select a size.");
      return;
    }
    setSizeError(null);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const focusedIndex = focusedProduct
    ? PRODUCTS.findIndex((p) => p.id === focusedProduct.id)
    : -1;

  return (
    <section
      id="rack"
      ref={stageRef}
      aria-label="Interactive clothing rack"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip pt-24 pb-8 transition-colors duration-700 sm:pt-28"
      style={{
        backgroundColor: activeTheme.bg,
        color: activeTheme.text,
      }}
    >
      {/* Oversized editorial typography behind the rack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center select-none px-4 text-center transition-opacity duration-700"
        style={{ opacity: focusedProduct ? 0.14 : 1 }}
      >
        <p
          className="font-mono-label mb-3 text-[10px] uppercase tracking-[0.38em] sm:text-xs"
          style={{ color: activeTheme.muted }}
        >
          Collection 01 · Interactive Showroom
        </p>
        <h1 className="font-editorial text-[14vw] leading-[0.88] tracking-[-0.03em] opacity-[0.09] sm:text-[12vw] lg:text-[10.5vw]">
          THREAD
          <br />
          THEORY
        </h1>
      </div>

      {/* Top sub-bar: instruction or Back to Rack */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pt-2 sm:px-8">
        {focusedProduct ? (
          <button
            type="button"
            onClick={closeFocus}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-opacity hover:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
            style={{ borderColor: activeTheme.border }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Rack
          </button>
        ) : (
          <p
            className="font-mono-label text-[10px] uppercase tracking-[0.26em] sm:text-[11px]"
            style={{ color: activeTheme.muted }}
          >
            DRAG TO EXPLORE — HOVER TO TURN — CLICK TO DISCOVER
          </p>
        )}

        {!focusedProduct && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => nudgeRack(1)}
              aria-label="Scroll rack left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-opacity hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
              style={{ borderColor: activeTheme.border }}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudgeRack(-1)}
              aria-label="Scroll rack right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-opacity hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
              style={{ borderColor: activeTheme.border }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Main Stage: Either Interactive Rack OR Focused Product Showcase */}
      {!focusedProduct ? (
        <div
          key="rack-view"
          className="relative z-10 my-auto flex w-full cursor-grab flex-col justify-center py-6 active:cursor-grabbing select-none touch-pan-y"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {/* Brushed Chrome Rail */}
          <div className="relative mx-auto w-full max-w-[1600px]">
            <div
              ref={railRef}
              className="chrome-rail relative z-20 mx-4 h-3 rounded-full sm:mx-8 sm:h-3.5"
              aria-hidden="true"
            />
          </div>

          {/* Sliding Garment Track */}
          <div
            ref={trackRef}
            className="relative z-10 -mt-1.5 flex items-start gap-4 px-6 sm:gap-6 sm:px-10"
            style={{ width: "max-content" }}
          >
            {PRODUCTS.map((product, idx) => {
              const isFlipped = !!flippedIds[product.id];
              return (
                <div
                  key={product.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{ transformOrigin: "top center" }}
                  className="group relative flex w-[155px] shrink-0 flex-col items-center sm:w-[195px] lg:w-[205px]"
                >
                  {/* Realistic Hanger Hook attached to chrome rail */}
                  <div
                    aria-hidden="true"
                    className="relative z-20 flex flex-col items-center"
                  >
                    <svg
                      width="44"
                      height="38"
                      viewBox="0 0 44 38"
                      fill="none"
                      className="drop-shadow-sm"
                    >
                      {/* Hook wrapping rail */}
                      <path
                        d="M22 2C25.5 2 28 4.5 28 7.5C28 10.2 25.5 11.8 23.2 13.2C22.4 13.7 22 14.4 22 15.5V19"
                        stroke="#7B8088"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      {/* Brushed chrome collar */}
                      <rect x="19.5" y="18" width="5" height="4" rx="1" fill="#A5AAB2" />
                      {/* Wooden/metal hanger shoulders */}
                      <path
                        d="M22 21L4 34.5C2.8 35.4 3.4 37 4.9 37H39.1C40.6 37 41.2 35.4 40 34.5L22 21Z"
                        fill="#2A2622"
                        stroke="#49423B"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  {/* Two-sided perspective flip shirt */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`${product.name}, ${formatPrice(product.price)}. Press Enter to inspect details.`}
                    onClick={() => openFocus(product)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openFocus(product);
                      }
                    }}
                    onMouseEnter={() => setCardFlipped(idx, product.id, true)}
                    onMouseLeave={() => setCardFlipped(idx, product.id, false)}
                    className="garment-flip-scene relative -mt-6 aspect-[4/5] w-full cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-current sm:-mt-7"
                  >
                    <div
                      ref={(el) => {
                        flipRefs.current[idx] = el;
                      }}
                      className="garment-flip-card relative h-full w-full"
                    >
                      {/* Front face */}
                      <div className="garment-face absolute inset-0 flex items-start justify-center">
                        <img
                          src={product.frontImage}
                          alt={`${product.name} front view`}
                          draggable={false}
                          className="h-full w-full object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.10)]"
                        />
                      </div>

                      {/* Back face */}
                      <div className="garment-face garment-face-back absolute inset-0 flex items-start justify-center">
                        <img
                          src={product.backImage}
                          alt={`${product.name} back view`}
                          draggable={false}
                          className="h-full w-full object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.10)]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Subtle floor contact shadow */}
                  <div
                    aria-hidden="true"
                    className="mt-1 h-3 w-28 rounded-full bg-black/12 blur-md transition-transform duration-300 group-hover:scale-105 sm:w-36"
                  />

                  {/* Minimalist garment caption + touch/keyboard turn toggle */}
                  <div className="mt-3 flex flex-col items-center text-center">
                    <span className="text-xs font-medium tracking-wide sm:text-sm">
                      {product.name}
                    </span>
                    <span
                      className="mt-0.5 text-[11px]"
                      style={{ color: activeTheme.muted }}
                    >
                      {formatPrice(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardFlipped(idx, product.id, !isFlipped);
                      }}
                      aria-label={`Show ${isFlipped ? "front" : "back"} view of ${product.name}`}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] opacity-80 transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
                      style={{ borderColor: activeTheme.border }}
                    >
                      <RotateCw className="h-2.5 w-2.5" />
                      {isFlipped ? "Back" : "Front"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Focused Product Showcase */
        <div
          key="focus-view"
          className="relative z-20 mx-auto my-auto flex w-full max-w-6xl flex-col items-center gap-8 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-14"
        >
          {/* Left: Centered Garment with Two-Sided Flip */}
          <div className="flex w-full flex-col items-center lg:w-[46%] lg:shrink-0">
            <div className="garment-flip-scene relative aspect-[4/5] w-full max-w-[320px] sm:max-w-[400px]">
              <div
                ref={(el) => {
                  if (focusedIndex >= 0) flipRefs.current[focusedIndex] = el;
                }}
                className="garment-flip-card relative h-full w-full"
              >
                <div className="garment-face absolute inset-0 flex items-center justify-center">
                  <img
                    src={focusedProduct.frontImage}
                    alt={`${focusedProduct.name} front view`}
                    className="h-full w-full object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.32)]"
                  />
                </div>
                <div className="garment-face garment-face-back absolute inset-0 flex items-center justify-center">
                  <img
                    src={focusedProduct.backImage}
                    alt={`${focusedProduct.name} back view`}
                    className="h-full w-full object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.32)]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCardFlipped(focusedIndex, focusedProduct.id, false)
                }
                className="rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-all"
                style={{
                  borderColor: activeTheme.border,
                  backgroundColor: !flippedIds[focusedProduct.id]
                    ? activeTheme.text
                    : "transparent",
                  color: !flippedIds[focusedProduct.id]
                    ? activeTheme.bg
                    : activeTheme.text,
                }}
              >
                Front View
              </button>
              <button
                type="button"
                onClick={() =>
                  setCardFlipped(focusedIndex, focusedProduct.id, true)
                }
                className="rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-all"
                style={{
                  borderColor: activeTheme.border,
                  backgroundColor: flippedIds[focusedProduct.id]
                    ? activeTheme.text
                    : "transparent",
                  color: flippedIds[focusedProduct.id]
                    ? activeTheme.bg
                    : activeTheme.text,
                }}
              >
                Back View
              </button>
            </div>
          </div>

          {/* Right: Editorial Product Details & Controls */}
          <div className="flex w-full min-w-0 flex-col lg:w-[50%]">
            <div className="flex items-center gap-3">
              <span
                className="font-mono-label text-[10px] uppercase tracking-[0.26em]"
                style={{ color: activeTheme.accent }}
              >
                {focusedProduct.category}
              </span>
              <span
                className="text-xs opacity-40"
                aria-hidden="true"
              >
                /
              </span>
              <span
                className="font-mono-label text-[10px] uppercase tracking-[0.22em]"
                style={{ color: activeTheme.muted }}
              >
                {focusedProduct.origin}
              </span>
            </div>

            <h2 className="font-editorial mt-2 text-3xl leading-tight sm:text-5xl">
              {focusedProduct.name}
            </h2>
            <p
              className="mt-1 text-sm sm:text-base"
              style={{ color: activeTheme.muted }}
            >
              {focusedProduct.subtitle} · {focusedProduct.fabric}
            </p>

            <p className="font-editorial mt-4 text-2xl sm:text-3xl">
              {formatPrice(focusedProduct.price)}
              <span
                className="ml-2 font-sans text-xs uppercase tracking-[0.16em]"
                style={{ color: activeTheme.muted }}
              >
                Demo Price
              </span>
            </p>

            <p
              className="mt-4 max-w-xl text-sm leading-relaxed"
              style={{ color: activeTheme.muted }}
            >
              {focusedProduct.description}
            </p>

            {/* Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.18em]">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="inline-flex items-center gap-1.5 text-xs underline underline-offset-4 opacity-80 hover:opacity-100"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Size Guide
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {SHIRT_SIZES.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setSelectedSize(sz);
                        setSizeError(null);
                      }}
                      aria-pressed={active}
                      className="min-w-12 rounded-full border px-4 py-2 text-xs font-medium tracking-[0.14em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
                      style={{
                        borderColor: active
                          ? activeTheme.text
                          : activeTheme.border,
                        backgroundColor: active
                          ? activeTheme.text
                          : "transparent",
                        color: active ? activeTheme.bg : activeTheme.text,
                      }}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
              {sizeError && (
                <p
                  role="alert"
                  className="mt-2 text-xs font-medium"
                  style={{ color: activeTheme.accent }}
                >
                  {sizeError}
                </p>
              )}
            </div>

            {/* Quantity + Add to Bag */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center rounded-full border px-2 py-1"
                style={{ borderColor: activeTheme.border }}
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 hover:opacity-70"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-8 text-center text-sm font-medium">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2 hover:opacity-70"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddFocusedToBag}
                className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
                style={{
                  backgroundColor: activeTheme.text,
                  color: activeTheme.bg,
                }}
              >
                <ShoppingBag className="h-4 w-4" />
                {addedFeedback ? "Added to Bag" : "Add to Bag"}
              </button>
            </div>

            {/* Garment details */}
            <ul
              className="mt-6 grid grid-cols-1 gap-1.5 border-t pt-4 text-xs sm:grid-cols-2"
              style={{
                borderColor: activeTheme.border,
                color: activeTheme.muted,
              }}
            >
              {focusedProduct.details.map((d) => (
                <li key={d}>· {d}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Bottom status bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 text-[10px] uppercase tracking-[0.22em] sm:px-8">
        <span style={{ color: activeTheme.muted }}>
          {focusedProduct
            ? `Palette: ${focusedProduct.theme.name}`
            : "06 Garments Suspended"}
        </span>
        <a
          href="#collection"
          onClick={() => {
            if (focusedProduct) closeFocus();
          }}
          className="underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          Browse Grid ↓
        </a>
      </div>
    </section>
  );
}
