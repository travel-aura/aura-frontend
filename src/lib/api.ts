import { getRefreshToken, refreshSession } from "@/lib/auth";

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function getAuthHeaders(): HeadersInit {
    const headers: HeadersInit = {
        "Content-Type": "application/json",
    };

    // Add Authorization header if token exists (but not for login/register)
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('aura_token');
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
    }

    return headers;
}

// Sends a request; if it comes back 401 (expired session), renews the session
// once and retries. buildInit is called again so the retry gets the new token.
async function fetchWithRefresh(path: string, buildInit: () => RequestInit): Promise<Response> {
    const res = await fetch(`${API_BASE}${path}`, buildInit());
    if (res.status !== 401 || typeof window === "undefined" || !getRefreshToken()) return res;
    const fresh = await refreshSession(true);
    if (!fresh) return res;
    return fetch(`${API_BASE}${path}`, buildInit());
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
    const res = await fetchWithRefresh(path, () => ({
        method: "POST",
        headers: getAuthHeaders(),
        credentials: "include", // IMPORTANT: receive/send httpOnly cookie
        body: JSON.stringify(body),
    }));

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error || `Request failed: ${res.status}`);
    return data as T;
}

export async function apiGet<T>(path: string): Promise<T> {
    const res = await fetchWithRefresh(path, () => ({
        method: "GET",
        headers: getAuthHeaders(),
        credentials: "include",
    }));

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error || `Request failed: ${res.status}`);
    return data as T;
}

export async function apiPut<T>(path: string, body: unknown): Promise<T> {
    const res = await fetchWithRefresh(path, () => ({
        method: "PUT",
        headers: getAuthHeaders(),
        credentials: "include",
        body: JSON.stringify(body),
    }));

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error || `Request failed: ${res.status}`);
    return data as T;
}

export async function apiDelete<T>(path: string): Promise<T> {
    const res = await fetchWithRefresh(path, () => ({
        method: "DELETE",
        headers: getAuthHeaders(),
        credentials: "include",
    }));

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error || `Request failed: ${res.status}`);
    return data as T;
}

// Available API endpoints:
// - POST /auth/register
// - POST /auth/login
// - POST /auth/logout
// - GET /me (get current user info)
// - PUT /api/profile/update (update user profile)
// - GET /api/auras/me (get current user's auras/posts)
// - GET /api/auras/me/stats (get current user's archetype stats)
// - GET /api/auras/feed?limit=10&offset=0 (get all auras paginated)
// - POST /api/auras/upload