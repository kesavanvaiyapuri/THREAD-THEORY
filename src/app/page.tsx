"use client";

import React, { useState, useCallback } from "react";
import { CartProvider } from "@/context/CartContext";
import { PRODUCTS, STUDIO_THEME } from "@/data/products";
import { Navbar } from "@/components/Navbar";
import { InteractiveRackHero } from "@/components/InteractiveRackHero";
import { CollectionGrid } from "@/components/CollectionGrid";
import { StorefrontSections } from "@/components/StorefrontSections";
import { CartDrawer } from "@/components/CartDrawer";
import { SizeGuideModal } from "@/components/SizeGuideModal";

function ShowroomContent() {
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const focusedProduct = PRODUCTS.find((p) => p.id === focusedId) ?? null;
  const activeTheme = focusedProduct ? focusedProduct.theme : STUDIO_THEME;

  const handleSelectForRack = useCallback((id: string) => {
    setFocusedId(id);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#161412]">
      <Navbar
        activeTheme={activeTheme}
        isFocused={!!focusedProduct}
        onResetFocus={() => setFocusedId(null)}
      />

      <main>
        <InteractiveRackHero
          focusedId={focusedId}
          onFocusChange={setFocusedId}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
        />
        <CollectionGrid onSelectForRack={handleSelectForRack} />
        <StorefrontSections onSelectForRack={handleSelectForRack} />
      </main>

      <CartDrawer />
      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <CartProvider>
      <ShowroomContent />
    </CartProvider>
  );
}
