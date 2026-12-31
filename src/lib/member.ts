"use client";

// Local member profile (no auth backend on this store yet). Join Us saves
// the profile on this device; Sign In matches against it. The password is
// never stored — only name/email/country for a personal touch.
export type MemberRole = "buyer" | "seller";

export type Member = {
  firstName: string;
  lastName: string;
  email: string;
  country?: string;
  role?: MemberRole;
  shopName?: string;
  joinedAt: string;
};

const KEY = "nike-member";
const SESSION_KEY = "nike-member-session";

export function getMember(): Member | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Member) : null;
  } catch {
    return null;
  }
}

export function saveMember(member: Member) {
  localStorage.setItem(KEY, JSON.stringify(member));
  localStorage.setItem(SESSION_KEY, member.email);
  window.dispatchEvent(new Event("nike-member-change"));
}

export function signInMember(email: string): Member | null {
  const member = getMember();
  if (member && member.email.toLowerCase() === email.trim().toLowerCase()) {
    localStorage.setItem(SESSION_KEY, member.email);
    window.dispatchEvent(new Event("nike-member-change"));
    return member;
  }
  return null;
}

export function signedInMember(): Member | null {
  try {
    const email = localStorage.getItem(SESSION_KEY);
    const member = getMember();
    return email && member && member.email === email ? member : null;
  } catch {
    return null;
  }
}

export function memberAccessToken(): string | null {
  try {
    return localStorage.getItem("nike-member-token");
  } catch {
    return null;
  }
}

export function signOutMember() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem("nike-member-token");
  window.dispatchEvent(new Event("nike-member-change"));
}

// --- Supabase Auth (real member accounts) ---------------------------------
// When NEXT_PUBLIC_SUPABASE_* env vars exist, Join Us / Sign In use Supabase
// Auth and the profiles table. The signed-in profile is cached locally so
// the header and checkout can read it synchronously. Without the env vars
// the device-local profile above is the fallback.

export function supabaseAuthConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

async function authFetch(path: string, body: unknown, accessToken?: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const response = await fetch(`${url}${path}`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${accessToken ?? anonKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      data.msg || data.message || data.error_description || "Authentication failed.",
    );
  }
  return data;
}

export async function joinMember(input: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  country?: string;
  role?: MemberRole;
  shopName?: string;
}): Promise<Member> {
  if (!supabaseAuthConfigured()) {
    const member: Member = {
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      country: input.country,
      role: input.role ?? "buyer",
      shopName: input.shopName,
      joinedAt: new Date().toISOString(),
    };
    saveMember(member);
    return member;
  }
  const data = await authFetch("/auth/v1/signup", {
    email: input.email,
    password: input.password,
    data: { first_name: input.firstName, last_name: input.lastName, role: input.role ?? "buyer", shop_name: input.shopName ?? null },
  });
  const userId = data.user?.id ?? data.id;
  const accessToken = data.access_token as string | undefined;
  if (userId && accessToken) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
    await fetch(`${url}/rest/v1/profiles`, {
      method: "POST",
      headers: {
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify({
        id: userId,
        first_name: input.firstName,
        last_name: input.lastName,
        email: input.email,
        country: input.country ?? null,
        role: input.role ?? "buyer",
        shop_name: input.shopName ?? null,
      }),
    }).catch(() => {});
  }
  const member: Member = {
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    country: input.country,
    role: input.role ?? "buyer",
    shopName: input.shopName,
    joinedAt: new Date().toISOString(),
  };
  if (accessToken) localStorage.setItem("nike-member-token", accessToken);
  saveMember(member);
  return member;
}

export async function signInMemberAsync(
  email: string,
  password: string,
): Promise<Member> {
  if (!supabaseAuthConfigured()) {
    const member = signInMember(email);
    if (!member) {
      throw new Error(
        getMember()
          ? "That email does not match the member account on this device."
          : "No member account on this device yet. Join Us first — it takes a minute.",
      );
    }
    return member;
  }
  const data = await authFetch("/auth/v1/token?grant_type=password", {
    email,
    password,
  });
  const meta = data.user?.user_metadata ?? {};
  let member: Member = {
    firstName: meta.first_name ?? email.split("@")[0],
    lastName: meta.last_name ?? "",
    email,
    joinedAt: data.user?.created_at ?? new Date().toISOString(),
  };
  // Prefer the profiles table row when it exists.
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
    const response = await fetch(
      `${url}/rest/v1/profiles?id=eq.${data.user.id}&select=*`,
      {
        headers: {
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${data.access_token}`,
        },
      },
    );
    const [profile] = await response.json();
    if (profile) {
      member = {
        firstName: profile.first_name || member.firstName,
        lastName: profile.last_name || member.lastName,
        email: profile.email || email,
        country: profile.country ?? undefined,
        role: profile.role ?? "buyer",
        shopName: profile.shop_name ?? undefined,
        joinedAt: profile.created_at ?? member.joinedAt,
      };
    }
  } catch {}
  if (data.access_token) localStorage.setItem("nike-member-token", data.access_token);
  if (!member.role) member.role = meta.role ?? "buyer";
  if (data.access_token) localStorage.setItem("nike-member-token", data.access_token);
  if (!member.role) member.role = meta.role ?? "buyer";
  saveMember(member);
  return member;
}

// --- Account settings -----------------------------------------------------

export async function changePassword(currentPassword: string, newPassword: string) {
  const member = signedInMember();
  const token = memberAccessToken();
  if (!member || !token || !supabaseAuthConfigured()) {
    throw new Error("Sign in again to change your password.");
  }
  // Verify the current password first so a borrowed session cannot lock
  // the owner out.
  await authFetch("/auth/v1/token?grant_type=password", {
    email: member.email,
    password: currentPassword,
  }).catch(() => {
    throw new Error("Current password is wrong.");
  });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const response = await fetch(`${url}/auth/v1/user`, {
    method: "PUT",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ password: newPassword }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.msg || data.message || "Could not change the password.");
  }
}

export async function updateMemberDetails(input: {
  firstName: string;
  lastName: string;
  country?: string;
}): Promise<Member> {
  const member = signedInMember();
  const token = memberAccessToken();
  if (!member) throw new Error("Sign in first.");
  const updated: Member = {
    ...member,
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    country: input.country?.trim() || member.country,
  };
  if (token && supabaseAuthConfigured()) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    // RLS lets a member update only their own profile row.
    const response = await fetch(`${url}/rest/v1/profiles?email=eq.${encodeURIComponent(member.email)}`, {
      method: "PATCH",
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        first_name: updated.firstName,
        last_name: updated.lastName,
        country: updated.country ?? null,
      }),
    });
    if (!response.ok) throw new Error("Could not save your details. Try again.");
  }
  saveMember(updated);
  return updated;
}
