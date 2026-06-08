export type AuthUser = {
  id: string;
  email?: string;
};

export type AuthSession = {
  access_token: string;
  refresh_token: string;
  expires_at?: number;
  user: AuthUser;
};

type SupabaseTokenResponse = {
  access_token: string;
  refresh_token: string;
  expires_in?: number;
  user: AuthUser;
};

const AUTH_STORAGE_KEY = "bank-financial-diagnosis-auth-v1";

function supabaseUrl(): string {
  return (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/$/, "");
}

function supabaseAnonKey(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
}

export function isSupabaseAuthConfigured(): boolean {
  return Boolean(supabaseUrl() && supabaseAnonKey());
}

function buildSession(response: SupabaseTokenResponse): AuthSession {
  const expiresAt = response.expires_in ? Math.floor(Date.now() / 1000) + response.expires_in : undefined;
  return {
    access_token: response.access_token,
    refresh_token: response.refresh_token,
    expires_at: expiresAt,
    user: response.user
  };
}

async function authRequest<T>(path: string, options: RequestInit, accessToken?: string): Promise<T> {
  if (!isSupabaseAuthConfigured()) {
    throw new Error("Supabase環境変数が未設定です。");
  }

  const response = await fetch(`${supabaseUrl()}${path}`, {
    ...options,
    headers: {
      apikey: supabaseAnonKey(),
      Authorization: `Bearer ${accessToken ?? supabaseAnonKey()}`,
      "Content-Type": "application/json",
      ...(options.headers ?? {})
    }
  });

  if (!response.ok) {
    const detail = (await response.json().catch(() => null)) as { msg?: string; error_description?: string; message?: string } | null;
    throw new Error(detail?.msg ?? detail?.error_description ?? detail?.message ?? "Supabase Auth request failed.");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export async function signInWithPassword(email: string, password: string): Promise<AuthSession> {
  const result = await authRequest<SupabaseTokenResponse>("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  return buildSession(result);
}

export async function refreshAuthSession(refreshToken: string): Promise<AuthSession> {
  const result = await authRequest<SupabaseTokenResponse>("/auth/v1/token?grant_type=refresh_token", {
    method: "POST",
    body: JSON.stringify({ refresh_token: refreshToken })
  });
  return buildSession(result);
}

export async function signOut(accessToken: string): Promise<void> {
  await authRequest<Record<string, never>>("/auth/v1/logout", { method: "POST", body: "{}" }, accessToken);
}

export async function getCurrentUser(accessToken: string): Promise<AuthUser> {
  return authRequest<AuthUser>("/auth/v1/user", { method: "GET" }, accessToken);
}

export function loadAuthSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed.access_token || !parsed.refresh_token || !parsed.user) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveAuthSession(session: AuthSession): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export function clearAuthSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function isAuthSessionExpired(session: AuthSession): boolean {
  if (!session.expires_at) return false;
  return session.expires_at <= Math.floor(Date.now() / 1000) + 60;
}
