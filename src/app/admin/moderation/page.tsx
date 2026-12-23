"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { apiGet, apiPost } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/hooks/useLanguage";
import { t, type UITextKey } from "@/lib/i18n";

interface Report { id: string; reporter_id: string; aura_id: string | null; reported_user_id: string | null; reason: string; details: string | null; created_at: string }
interface ReportedAura { id: string; user_id: string; title: string; image_urls: string[]; hidden_at: string | null }
interface Person { user_id: string; name: string | null }
interface AdminResponse { reports: Report[]; auras: ReportedAura[]; users: Person[] }

const REASON_KEYS: Record<string, UITextKey> = {
  spam: "reasonSpam", nudity: "reasonNudity", harassment: "reasonHarassment", violence: "reasonViolence",
  privacy: "reasonPrivacy", copyright: "reasonCopyright", other: "reasonOther",
};

/** Open reports, grouped by post or by account. Only admins get data; everyone else sees "not found". */
export default function ModerationPage() {
  const router = useRouter();
  const { token, ready } = useAuth();
  const { language } = useLanguage();
  const [data, setData] = useState<AdminResponse | null>(null);
  const [denied, setDenied] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(() => {
    apiGet<AdminResponse>("/api/admin/reports").then(setData).catch(() => setDenied(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (!token) { router.replace("/login"); return; }
    load();
  }, [ready, token, load]); // eslint-disable-line react-hooks/exhaustive-deps

  const groups = useMemo(() => {
    if (!data) return [];
    const byKey = new Map<string, Report[]>();
    for (const r of data.reports) {
      const key = r.aura_id ? `post:${r.aura_id}` : `user:${r.reported_user_id}`;
      byKey.set(key, [...(byKey.get(key) ?? []), r]);
    }
    return [...byKey.entries()].sort((a, b) => b[1].length - a[1].length);
  }, [data]);

  const nameOf = (id: string | null) => data?.users.find((u) => u.user_id === id)?.name || t("vieuuUser", language);
  const act = async (key: string, path: string) => {
    setBusy(key);
    try { await apiPost(path, {}); load(); } finally { setBusy(null); }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F7F3EC]">
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <button onClick={() => router.back()} aria-label={t("goBack", language)} className="flex items-center justify-center">
          <svg className="size-6 text-[#1A1613]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <span className="text-[17px] font-bold text-[#1A1613]">{t("moderation", language)}</span>
      </div>

      <div className="flex-1 px-4 pb-10 lg:mx-auto lg:w-full lg:max-w-[720px]">
        {denied ? (
          <p className="py-16 text-center text-[15px] text-[#6B5F52]">{t("pageNotFound", language)}</p>
        ) : !data ? (
          <p className="py-16 text-center text-[15px] text-[#6B5F52]">{t("loading", language)}</p>
        ) : groups.length === 0 ? (
          <p className="py-16 text-center text-[15px] text-[#6B5F52]">{t("modNoReports", language)}</p>
        ) : (
          <ul className="space-y-3">
            {groups.map(([key, reports]) => {
              const auraId = reports[0].aura_id;
              const aura = auraId ? data.auras.find((a) => a.id === auraId) : null;
              const count = t(reports.length === 1 ? "nReport" : "nReports", language).replace("{n}", String(reports.length));
              return (
                <li key={key} className="rounded-2xl bg-white p-3">
                  <div className="flex gap-3">
                    {aura?.image_urls?.[0] ? (
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-[#EDE6D9]">
                        <Image src={aura.image_urls[0]} alt="" fill className="object-cover" sizes="80px" />
                      </div>
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-semibold text-[#1A1613]">
                        {aura ? aura.title : `${t("modAccountReport", language)}: ${nameOf(reports[0].reported_user_id)}`}
                      </p>
                      <p className="text-[12px] text-[#6B5F52]">
                        {count}
                        {aura?.hidden_at && <span className="ml-2 rounded bg-[#F9ECE7] px-1.5 py-0.5 text-[11px] font-semibold text-[#8A3F22]">{t("modHidden", language)}</span>}
                      </p>
                      <ul className="mt-1.5 space-y-1">
                        {reports.map((r) => (
                          <li key={r.id} className="text-[12px] text-[#1A1613]">
                            <span className="font-semibold">{t(REASON_KEYS[r.reason] ?? "reasonOther", language)}</span>
                            <span className="text-[#6B5F52]"> · {t("modReportedBy", language).replace("{name}", nameOf(r.reporter_id))}</span>
                            {r.details && <span className="block text-[#6B5F52]">“{r.details}”</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {aura && (
                      <Link href={`/post/${aura.id}`} className="rounded-lg bg-[#EDE6D9] px-3 py-1.5 text-[13px] font-semibold text-[#1A1613]">
                        {t("modViewPost", language)}
                      </Link>
                    )}
                    {!aura && reports[0].reported_user_id && (
                      <Link href={`/profile/${reports[0].reported_user_id}`} className="rounded-lg bg-[#EDE6D9] px-3 py-1.5 text-[13px] font-semibold text-[#1A1613]">
                        {nameOf(reports[0].reported_user_id)}
                      </Link>
                    )}
                    {aura && !aura.hidden_at && (
                      <button disabled={busy === key} onClick={() => act(key, `/api/admin/auras/${aura.id}/hide`)}
                        className="rounded-lg bg-[#C0392B] px-3 py-1.5 text-[13px] font-semibold text-white disabled:opacity-50">
                        {t("modHide", language)}
                      </button>
                    )}
                    {aura?.hidden_at ? (
                      <button disabled={busy === key} onClick={() => act(key, `/api/admin/auras/${aura.id}/restore`)}
                        className="rounded-lg border border-[#D4C4A8] px-3 py-1.5 text-[13px] font-semibold text-[#1A1613] disabled:opacity-50">
                        {t("modRestore", language)}
                      </button>
                    ) : (
                      <button
                        disabled={busy === key}
                        onClick={async () => {
                          setBusy(key);
                          try { await Promise.all(reports.map((r) => apiPost(`/api/admin/reports/${r.id}/dismiss`, {}))); load(); }
                          finally { setBusy(null); }
                        }}
                        className="rounded-lg border border-[#D4C4A8] px-3 py-1.5 text-[13px] font-semibold text-[#1A1613] disabled:opacity-50">
                        {t("modDismiss", language)}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
