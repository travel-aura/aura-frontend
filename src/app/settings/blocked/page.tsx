"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiDelete, apiGet } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/hooks/useLanguage";
import { t } from "@/lib/i18n";
import AvatarImage from "@/components/AvatarImage";

interface BlockedUser { user_id: string; name: string | null; avatar_url: string | null }

export default function BlockedAccountsPage() {
  const router = useRouter();
  const { token, ready } = useAuth();
  const { language } = useLanguage();
  const [users, setUsers] = useState<BlockedUser[] | null>(null);
  const [pending, setPending] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    if (!token) { router.replace("/login"); return; }
    apiGet<{ users: BlockedUser[] }>("/api/blocks").then((r) => setUsers(r.users)).catch(() => setUsers([]));
  }, [ready, token]); // eslint-disable-line react-hooks/exhaustive-deps

  const unblock = async (id: string) => {
    setPending(id);
    try {
      await apiDelete(`/api/blocks/${id}`);
      setUsers((u) => (u ?? []).filter((x) => x.user_id !== id));
    } catch { /* keep the row so they can retry */ }
    finally { setPending(null); }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F7F3EC]">
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <button onClick={() => router.back()} aria-label={t("goBack", language)} className="flex items-center justify-center">
          <svg className="size-6 text-[#1A1613]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <span className="text-[17px] font-bold text-[#1A1613]">{t("blockedAccounts", language)}</span>
      </div>

      <div className="flex-1 px-4 pb-10 lg:mx-auto lg:w-full lg:max-w-[620px]">
        {users === null ? (
          <p className="py-16 text-center text-[15px] text-[#6B5F52]">{t("loading", language)}</p>
        ) : users.length === 0 ? (
          <p className="py-16 text-center text-[15px] text-[#6B5F52]">{t("noBlockedAccounts", language)}</p>
        ) : (
          <ul className="mt-2 overflow-hidden rounded-2xl bg-[#EDE6D9]">
            {users.map((u, i) => (
              <li key={u.user_id} className={`flex items-center gap-3 px-4 py-3 ${i > 0 ? "border-t border-[#D4C4A8]" : ""}`}>
                <div className="relative size-10 shrink-0 overflow-hidden rounded-full bg-[#F7F3EC]">
                  <AvatarImage src={u.avatar_url} name={u.name ?? undefined} alt={u.name ?? ""} fill className="object-cover" sizes="40px" />
                </div>
                <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-[#1A1613]">{u.name || t("vieuuUser", language)}</span>
                <button
                  onClick={() => unblock(u.user_id)}
                  disabled={pending === u.user_id}
                  className="rounded-lg border border-[#D4C4A8] bg-[#F7F3EC] px-3 py-1.5 text-[13px] font-semibold text-[#1A1613] disabled:opacity-50"
                >
                  {t("unblock", language)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
