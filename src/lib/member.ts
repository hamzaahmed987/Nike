"use client";

// Local member profile (no auth backend on this store yet). Join Us saves
// the profile on this device; Sign In matches against it. The password is
// never stored — only name/email/country for a personal touch.
export type Member = {
  firstName: string;
  lastName: string;
  email: string;
  country?: string;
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

export function signOutMember() {
  localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event("nike-member-change"));
}
