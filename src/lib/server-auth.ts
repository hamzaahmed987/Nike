// Verify a Supabase Auth access token server-side and load the profile.
export type AuthedUser = {
  id: string;
  email: string;
  role: "buyer" | "seller";
  firstName: string;
  lastName: string;
  shopName?: string;
};

export async function verifyMember(request: Request): Promise<AuthedUser | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!url || !anonKey || !token) return null;
  try {
    const userRes = await fetch(`${url}/auth/v1/user`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!userRes.ok) return null;
    const user = await userRes.json();
    let profile: Record<string, unknown> | null = null;
    if (serviceKey) {
      const profileRes = await fetch(
        `${url}/rest/v1/profiles?id=eq.${user.id}&select=*`,
        {
          headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
          cache: "no-store",
        },
      );
      if (profileRes.ok) [profile] = await profileRes.json();
    }
    return {
      id: user.id,
      email: user.email,
      role: (profile?.role as AuthedUser["role"]) ?? user.user_metadata?.role ?? "buyer",
      firstName: (profile?.first_name as string) ?? user.user_metadata?.first_name ?? "",
      lastName: (profile?.last_name as string) ?? user.user_metadata?.last_name ?? "",
      shopName: (profile?.shop_name as string) ?? user.user_metadata?.shop_name ?? undefined,
    };
  } catch {
    return null;
  }
}

export function serviceFetch(path: string, init: RequestInit = {}) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });
}
