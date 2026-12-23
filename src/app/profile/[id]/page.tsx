"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { API_BASE } from "@/lib/api";
import { getToken } from "@/lib/auth";
import PostGrid from "@/components/PostGrid";
import { useLanguage } from "@/hooks/useLanguage";
import { translateTag, t } from "@/lib/i18n";
import type { PublicProfileResponse, ArchetypeStats, Aura } from "../../../../shared/aura-schema";
import AvatarImage from "@/components/AvatarImage";
import AtlasSection from "@/components/profile/AtlasSection";
import GuideCards from "@/components/profile/GuideCards";
import CommonGround from "@/components/profile/CommonGround";
import { toCityEntries } from "@/components/CityList";
import { buildGuides, filterByCountry } from "@/lib/atlas";
import { getUserId } from "@/lib/auth";
import { ActionSheet, MoreButton } from "@/components/moderation/Sheet";
import ReportSheet from "@/components/moderation/ReportSheet";
import BlockSheet from "@/components/moderation/BlockSheet";

const TABS = ["Guides", "Posts"] as const;
type Tab = (typeof TABS)[number];

export default function PublicProfilePage() {
  const params = useParams();
  const router = useRouter();
  const userId = params.id as string;

  const { language } = useLanguage();
  const [profile, setProfile] = useState<PublicProfileResponse["profile"] | null>(null);
  const [posts, setPosts] = useState<Aura[]>([]);
  const [stats, setStats] = useState<ArchetypeStats>({
    photo_spots: 0, wanderings: 0, indoor_vibes: 0,
    city_count: 0, verified_count: 0, follower_count: 0, top_tags: [], cities: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [followPending, setFollowPending] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [viewerId, setViewerId] = useState<string | null>(null);
  const [showMore, setShowMore] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [showBlock, setShowBlock] = useState(false);

  useEffect(() => { setViewerId(getUserId()); }, []);

  const visiblePosts = useMemo(() => filterByCountry(posts, selectedCountry), [posts, selectedCountry]);
  const guides = useMemo(() => buildGuides(visiblePosts), [visiblePosts]);
  const allGuides = useMemo(() => buildGuides(posts), [posts]);
  const tab: Tab = activeTab ?? (guides.length > 0 ? "Guides" : "Posts");

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        setLoading(true);
        const token = getToken();
        const headers: Record<string, string> = {};
        if (token) headers.Authorization = `Bearer ${token}`;
        const res = await fetch(`${API_BASE}/api/users/${userId}`, { headers, signal: controller.signal });
        if (!res.ok) throw new Error("User not found");
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data: PublicProfileResponse & { auras?: Aura[] } = await res.json();
        setProfile(data.profile);
        // Backend may return posts under 'posts' or 'auras'
        setPosts(data.posts ?? data.auras ?? []);
        setStats(data.stats ?? { photo_spots: 0, wanderings: 0, indoor_vibes: 0, city_count: 0, verified_count: 0, follower_count: 0, top_tags: [], cities: [] });
      } catch (err) {
        if ((err as Error).name !== "AbortError") setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [userId]);

  const handleFollow = async () => {
    if (!profile || followPending) return;
    setFollowPending(true);
    const token = getToken();
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;
    try {
      if (profile.is_following) {
        await fetch(`${API_BASE}/api/follows/${profile.user_id}`, { method: "DELETE", headers });
        setProfile((p) => p ? { ...p, is_following: false, follower_count: p.follower_count - 1 } : p);
      } else {
        await fetch(`${API_BASE}/api/follows`, { method: "POST", headers, body: JSON.stringify({ user_id: profile.user_id }) });
        setProfile((p) => p ? { ...p, is_following: true, follower_count: p.follower_count + 1 } : p);
      }
    } catch { /* keep optimistic state */ }
    finally { setFollowPending(false); }
  };

  const copyShare = async () => {
    const url = `${window.location.origin}/profile/${userId}`;
    try { await navigator.clipboard.writeText(url); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta);
    }
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F3EC]">
        <p className="text-[15px] text-[#6B5F52]">{t('loading', language)}</p>
      </div>
    );
  }

  if (error || !profile) {
    if (!getToken()) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F7F3EC] px-8 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-[#EDE6D9]">
            <svg className="size-8 text-[#6B5F52]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <p className="text-[18px] font-bold text-[#1A1613]">{t('loginToSeeProfile', language)}</p>
            <p className="mt-1 text-[14px] text-[#6B5F52]">{t('loginToSeeProfileSub', language)}</p>
          </div>
          <Link
            href={`/login?redirect=/profile/${userId}`}
            className="w-full rounded-xl bg-[#B85C38] py-3.5 text-[15px] font-semibold text-white"
          >
            {t('logIn', language)}
          </Link>
          <Link
            href={`/register?redirect=/profile/${userId}`}
            className="w-full rounded-xl bg-[#EDE6D9] py-3.5 text-[15px] font-semibold text-[#1A1613]"
          >
            {t('signUp', language)}
          </Link>
          <button onClick={() => router.back()} className="text-[14px] text-[#A09080]">
            {t('goBack', language)}
          </button>
        </div>
      );
    }
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F3EC] px-4">
        <p className="text-[15px] font-semibold text-red-600">{error || t('userNotFound', language)}</p>
        <button onClick={() => router.back()} className="mt-4 rounded-lg bg-[#EDE6D9] px-4 py-2 text-[14px] font-medium text-[#1A1613]">
          {t('goBack', language)}
        </button>
      </div>
    );
  }

  const topTags = stats.top_tags ?? [];

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#F7F3EC]">
      {/* Back header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-2">
        <button
          onClick={() => window.history.length > 1 ? router.back() : router.push("/")}
          className="flex items-center"
        >
          <svg className="size-6 text-[#1A1613]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <span className="min-w-0 flex-1 truncate text-[17px] font-bold text-[#1A1613]">{profile.name}</span>
        {viewerId && viewerId !== userId && (
          <MoreButton label={t('moreOptions', language)} onClick={() => setShowMore(true)} />
        )}
      </div>

      {viewerId && viewerId !== userId && (
        <>
          <ActionSheet
            open={showMore}
            onClose={() => setShowMore(false)}
            label={t('moreOptions', language)}
            cancelLabel={t('cancel', language)}
            actions={[
              { label: t('reportUser', language), onClick: () => setShowReport(true) },
              { label: t('blockUser', language).replace('{name}', profile.name), onClick: () => setShowBlock(true), danger: true },
            ]}
          />
          <ReportSheet open={showReport} onClose={() => setShowReport(false)} target={{ userId }} language={language} />
          <BlockSheet
            open={showBlock}
            onClose={() => setShowBlock(false)}
            userId={userId}
            name={profile.name}
            language={language}
            onBlocked={() => router.replace("/")}
          />
        </>
      )}

      <div className="flex-1 overflow-y-auto pb-6">
        <div className="lg:max-w-[740px] lg:mx-auto">

        {/* ── Profile header ── */}
        <div className="flex items-start gap-4 px-4 pt-3">
          {/* Avatar */}
          <div className="relative size-[80px] shrink-0 overflow-hidden rounded-full border border-[#D4C4A8]">
            <AvatarImage src={profile.avatar_url} name={profile.name} alt={profile.name} fill className="object-cover" sizes="80px" />
          </div>

          {/* Name + stats */}
          <div className="min-w-0 flex-1">
            <p className="text-[17px] font-bold leading-tight text-[#1A1613]">{profile.name}</p>
            <div className="mt-2.5 flex items-stretch divide-x divide-[#D4C4A8]">
              <div className="flex flex-1 flex-col items-center gap-0.5 px-1">
                <span className="text-[12px] text-[#6B5F52]">{t('statVerified', language)}</span>
                <span className="text-[17px] font-bold text-[#1A1613]">{stats.verified_count}</span>
              </div>
              <Link href={`/profile/${userId}/cities`} className="flex flex-1 flex-col items-center gap-0.5 px-1">
                <span className="text-[12px] text-[#6B5F52]">{t('statCities', language)}</span>
                <span className="text-[17px] font-bold text-[#1A1613]">{stats.city_count}</span>
              </Link>
              <div className="flex flex-1 flex-col items-center gap-0.5 px-1">
                <span className="text-[12px] text-[#6B5F52]">{t('statFriends', language)}</span>
                <span className="text-[17px] font-bold text-[#1A1613]">{stats.friend_count ?? stats.follower_count}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        {profile.bio && (
          <p className="mt-2 px-4 text-[13px] leading-relaxed text-[#6B5F52]">{profile.bio}</p>
        )}

        {/* Top user tags */}
        {topTags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 px-4">
            {topTags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 rounded-[6px] bg-[#EDE6D9] px-3 py-1 text-[12px] font-medium text-[#6B5F52]">
                <svg className="size-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
                {translateTag(tag, language)}
              </span>
            ))}
          </div>
        )}

        {/* Follow + Share buttons */}
        <div className="mt-3 flex gap-2 px-4">
          <button
            onClick={handleFollow}
            disabled={followPending}
            className={`flex-1 rounded-lg py-[8px] text-[13px] font-semibold transition-colors disabled:opacity-60 ${
              profile.is_following
                ? "border border-[#D4C4A8] bg-[#F7F3EC] text-[#1A1613]"
                : "bg-[#B85C38] text-white"
            }`}
          >
            {profile.is_following ? t('followingBtn', language) : t('follow', language)}
          </button>
          <button
            onClick={copyShare}
            className="flex-1 rounded-lg bg-[#EDE6D9] py-[8px] text-[13px] font-medium text-[#1A1613] transition-colors"
          >
            {shareCopied ? t('copied', language) : t('shareProfile', language)}
          </button>
        </div>

        {viewerId && viewerId !== userId && (
          <CommonGround
            profileUserId={userId}
            profileCities={toCityEntries(stats)}
            guides={allGuides}
            language={language}
          />
        )}

        <AtlasSection
          posts={posts}
          language={language}
          selectedCountry={selectedCountry}
          onSelectCountry={setSelectedCountry}
        />

        {/* Tabs */}
        <div className="mt-4 flex border-b border-[#D4C4A8]">
          {TABS.map((name) => (
            <button
              key={name}
              onClick={() => setActiveTab(name)}
              className="relative flex-1 py-[10px] text-[14px] font-medium text-[#1A1613]"
            >
              {name === "Guides" ? t('guidesTab', language) : t('postsTab', language)}
              {tab === name && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B85C38]" />}
            </button>
          ))}
        </div>
        <div className="px-0.5 py-0.5">
          {tab === "Guides" ? (
            <GuideCards
              guides={guides}
              userId={userId}
              language={language}
              emptyTitle={t('noGuidesYet', language)}
              emptyMessage={t('noUserGuides', language)}
            />
          ) : (
            <PostGrid
              posts={visiblePosts}
              emptyTitle={t('noPostsYet', language)}
              emptyMessage={t('noUserPosts', language)}
            />
          )}
        </div>
        </div>{/* end lg:max-w wrapper */}
      </div>
    </div>
  );
}
