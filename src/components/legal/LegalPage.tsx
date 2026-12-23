import Link from "next/link";
import type { ReactNode } from "react";

export const CONTACT_EMAIL = "jasminegau112233@gmail.com";
export const LEGAL_UPDATED = "December 23, 2026";

/** Shared layout for the privacy policy and terms (English). */
export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-[#F7F3EC]">
      <div className="mx-auto max-w-[720px] px-5 pt-6 pb-16">
        <Link href="/" className="text-[20px] font-bold text-[#B85C38]">Vieuu</Link>
        <h1 className="mt-6 text-[28px] font-bold leading-tight text-[#1A1613]">{title}</h1>
        <p className="mt-1 text-[13px] text-[#6B5F52]">Last updated {LEGAL_UPDATED}</p>
        <div className="legal mt-6 space-y-4 text-[15px] leading-relaxed text-[#1A1613] [&_a]:font-semibold [&_a]:text-[#B85C38] [&_h2]:mt-8 [&_h2]:text-[18px] [&_h2]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_li]:mt-1.5 [&_ul]:mt-2">
          {children}
        </div>
        <p className="mt-12 text-[13px] text-[#6B5F52]">
          <Link href="/privacy">Privacy policy</Link> · <Link href="/terms">Terms of use</Link>
        </p>
      </div>
    </div>
  );
}

export function Email() {
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}
