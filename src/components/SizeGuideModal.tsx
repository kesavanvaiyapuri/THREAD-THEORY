"use client";

import React from "react";
import { X } from "lucide-react";
import { SIZE_GUIDE } from "@/data/products";

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Shirt size guide"
    >
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-[#F6F3EC] p-6 text-[#161412] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#6A645B]">
              Garment Measurements
            </p>
            <h3 className="font-editorial mt-1 text-2xl">Size Guide (XS–XL)</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="rounded-full p-2 hover:bg-black/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-2 text-xs text-[#6A645B]">
          Measured flat across the garment. For a more tailored drape on boxy or resort cuts, take
          your true size.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-black/15 text-[10px] uppercase tracking-[0.16em] text-[#6A645B]">
                <th className="py-2.5 pr-4">Size</th>
                <th className="py-2.5 pr-4">Chest</th>
                <th className="py-2.5 pr-4">Shoulder</th>
                <th className="py-2.5">Back Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {SIZE_GUIDE.map((row) => (
                <tr key={row.size}>
                  <td className="py-3 pr-4 font-semibold">{row.size}</td>
                  <td className="py-3 pr-4">{row.chest}</td>
                  <td className="py-3 pr-4">{row.shoulder}</td>
                  <td className="py-3">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
