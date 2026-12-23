"use client";

import { useEffect, type ReactNode } from "react";

/** Bottom sheet in the app's style. Closes on backdrop tap or Escape. */
export default function Sheet({ open, onClose, children, label }: { open: boolean; onClose: () => void; children: ReactNode; label: string }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-[#F9F6F0] px-4 pt-5 pb-8 shadow-xl lg:max-w-[500px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#D4C4A8]" />
        {children}
      </div>
    </div>
  );
}

export function MoreButton({ onClick, label, className = "" }: { onClick: () => void; label: string; className?: string }) {
  return (
    <button onClick={onClick} aria-label={label} className={`flex items-center justify-center ${className}`}>
      <svg className="size-5 text-[#1A1613]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" />
      </svg>
    </button>
  );
}

export interface SheetAction { label: string; onClick: () => void; danger?: boolean }

/** A list of actions, like the "⋯" menu on a post */
export function ActionSheet({ open, onClose, actions, cancelLabel, label }: { open: boolean; onClose: () => void; actions: SheetAction[]; cancelLabel: string; label: string }) {
  return (
    <Sheet open={open} onClose={onClose} label={label}>
      <div className="overflow-hidden rounded-xl bg-[#EDE6D9]">
        {actions.map((a, i) => (
          <button
            key={a.label}
            onClick={() => { onClose(); a.onClick(); }}
            className={`w-full px-4 py-3.5 text-left text-[15px] font-semibold ${i > 0 ? "border-t border-[#D4C4A8]" : ""} ${a.danger ? "text-[#C0392B]" : "text-[#1A1613]"}`}
          >
            {a.label}
          </button>
        ))}
      </div>
      <button onClick={onClose} className="mt-3 w-full rounded-xl bg-[#EDE6D9] py-3.5 text-[15px] font-semibold text-[#1A1613]">
        {cancelLabel}
      </button>
    </Sheet>
  );
}
