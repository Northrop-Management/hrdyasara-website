"use client";

import Image from "next/image";
import { useEffect } from "react";
import { X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

type DonationQrModalProps = {
  open: boolean;
  onClose: () => void;
  qrSrc?: string;
  qrAlt?: string;
};

export default function DonationQrModal({
  open,
  onClose,
  qrSrc = "/donate/hrdyasara-upi-donation-qr.webp",
  qrAlt = "HrdyaSara Foundation UPI Donation QR Code",
}: DonationQrModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="donate-qr-modal-heading"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92svh] w-full max-w-[420px] overflow-y-auto rounded-[24px] border border-[#F2DDD0] bg-[#FFFDF9] p-6 text-center shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close donation QR popup"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF0E5] text-[#8D111C] transition hover:bg-[#FBE2DB]"
        >
          <X size={18} />
        </button>
        <h3
          id="donate-qr-modal-heading"
          className="font-serif text-2xl font-bold text-[#8D111C]"
        >
          Scan to Donate
        </h3>
        <p className="mt-1 text-xs text-[#554A46]">
          All donations are eligible for 80G tax deductions.
        </p>
        <div className="mx-auto mt-4 w-fit rounded-2xl border border-[#F2DDD0] bg-white p-4 shadow-sm">
          <Image
            src={qrSrc}
            alt={qrAlt}
            width={600}
            height={813}
            quality={95}
            className="h-auto w-[250px] object-contain sm:w-[310px]"
          />
        </div>
        <p className="mt-4 text-xs font-semibold text-[#C95C26]">
          80G Unique Registration No.{" "}
          <span className="font-bold text-[#46362F]">
            {siteConfig.registrationNumber}
          </span>
        </p>
      </div>
    </div>
  );
}
