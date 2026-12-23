"use client";

import { useState } from "react";
import Sheet from "./Sheet";
import { apiPost } from "@/lib/api";
import { t, type Language, type UITextKey } from "@/lib/i18n";

const REASONS: { value: string; key: UITextKey }[] = [
  { value: "spam", key: "reasonSpam" },
  { value: "nudity", key: "reasonNudity" },
  { value: "harassment", key: "reasonHarassment" },
  { value: "violence", key: "reasonViolence" },
  { value: "privacy", key: "reasonPrivacy" },
  { value: "copyright", key: "reasonCopyright" },
  { value: "other", key: "reasonOther" },
];
const MAX_DETAILS = 500;

interface Props {
  open: boolean;
  onClose: () => void;
  /** Report one post or one account */
  target: { auraId: string } | { userId: string };
  language: Language;
}

export default function ReportSheet({ open, onClose, target, language }: Props) {
  const [reason, setReason] = useState<string | null>(null);
  const [details, setDetails] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  // Start fresh next time it opens
  const close = () => {
    onClose();
    setReason(null);
    setDetails("");
    setState("idle");
  };

  const isPost = "auraId" in target;
  const send = async () => {
    if (!reason || state === "sending") return;
    setState("sending");
    try {
      await apiPost("/api/reports", {
        ...(isPost ? { aura_id: target.auraId } : { user_id: target.userId }),
        reason,
        details: details.trim() || undefined,
      });
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  const title = isPost ? t("reportPost", language) : t("reportUser", language);
  return (
    <Sheet open={open} onClose={close} label={title}>
      {state === "sent" ? (
        <div className="py-4 text-center">
          <p className="text-[17px] font-bold text-[#1A1613]">✓</p>
          <p className="mt-2 text-[15px] text-[#1A1613]">{t("reportThanks", language)}</p>
          <button onClick={close} className="mt-6 w-full rounded-xl bg-[#1A1613] py-3.5 text-[15px] font-semibold text-white">
            {t("modClose", language)}
          </button>
        </div>
      ) : (
        <>
          <p className="text-[17px] font-bold text-[#1A1613]">{title}</p>
          <p className="mt-1 text-[14px] text-[#6B5F52]">{t("reportWhy", language)}</p>
          <div className="mt-3 overflow-hidden rounded-xl bg-[#EDE6D9]" role="radiogroup">
            {REASONS.map((r, i) => (
              <label key={r.value} className={`flex cursor-pointer items-center gap-3 px-4 py-3 ${i > 0 ? "border-t border-[#D4C4A8]" : ""}`}>
                <input
                  type="radio"
                  name="report-reason"
                  value={r.value}
                  checked={reason === r.value}
                  onChange={() => setReason(r.value)}
                  className="size-4 accent-[#B85C38]"
                />
                <span className="text-[15px] text-[#1A1613]">{t(r.key, language)}</span>
              </label>
            ))}
          </div>
          <label className="mt-4 block text-[13px] text-[#6B5F52]" htmlFor="report-details">{t("reportDetails", language)}</label>
          <textarea
            id="report-details"
            value={details}
            onChange={(e) => setDetails(e.target.value.slice(0, MAX_DETAILS))}
            rows={3}
            maxLength={MAX_DETAILS}
            className="mt-1.5 w-full resize-none rounded-lg border border-[#D4C4A8] bg-white px-3 py-2 text-[15px] outline-none focus:border-[#B85C38]"
          />
          {state === "failed" && <p className="mt-2 text-[13px] text-[#C0392B]">{t("reportFailed", language)}</p>}
          <button
            onClick={send}
            disabled={!reason || state === "sending"}
            className="mt-4 w-full rounded-xl bg-[#B85C38] py-3.5 text-[15px] font-semibold text-white disabled:opacity-40"
          >
            {state === "sending" ? t("sendingReport", language) : t("sendReport", language)}
          </button>
          <button onClick={close} className="mt-3 w-full rounded-xl bg-[#EDE6D9] py-3.5 text-[15px] font-semibold text-[#1A1613]">
            {t("cancel", language)}
          </button>
        </>
      )}
    </Sheet>
  );
}
