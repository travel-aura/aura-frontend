"use client";

import { useState } from "react";
import Sheet from "./Sheet";
import { apiPost } from "@/lib/api";
import { t, type Language } from "@/lib/i18n";

interface Props {
  open: boolean;
  onClose: () => void;
  userId: string;
  name: string;
  language: Language;
  /** Called after the block went through (e.g. leave the page) */
  onBlocked: () => void;
}

export default function BlockSheet({ open, onClose, userId, name, language, onBlocked }: Props) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  const confirm = async () => {
    setPending(true);
    setFailed(false);
    try {
      await apiPost("/api/blocks", { user_id: userId });
      onClose();
      onBlocked();
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  const title = t("blockConfirmTitle", language).replace("{name}", name);
  return (
    <Sheet open={open} onClose={onClose} label={title}>
      <p className="text-center text-[17px] font-bold text-[#1A1613]">{title}</p>
      <p className="mt-1.5 text-center text-[14px] text-[#6B5F52]">{t("blockConfirmDesc", language)}</p>
      {failed && <p className="mt-2 text-center text-[13px] text-[#C0392B]">{t("blockFailed", language)}</p>}
      <button
        onClick={confirm}
        disabled={pending}
        className="mt-5 w-full rounded-xl bg-[#C0392B] py-3.5 text-[15px] font-semibold text-white disabled:opacity-60"
      >
        {pending ? t("blocking", language) : t("block", language)}
      </button>
      <button onClick={onClose} className="mt-3 w-full rounded-xl bg-[#EDE6D9] py-3.5 text-[15px] font-semibold text-[#1A1613]">
        {t("cancel", language)}
      </button>
    </Sheet>
  );
}
