"use client";

import { useEffect, useState } from "react";
import JoinForm from "../components/JoinForm";
import SignInForm from "../components/SignInForm";

// One auth page: Join Us. Creating an account is the default;
// existing members switch to sign-in on the same page.
export default function JoinUs() {
  const [mode, setMode] = useState<"join" | "signin">("join");
  const [next, setNext] = useState<string | undefined>(undefined);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("mode") === "signin") setMode("signin");
    const target = params.get("next");
    if (target && target.startsWith("/")) setNext(target);
  }, []);

  return mode === "join" ? (
    <JoinForm onSwitch={() => setMode("signin")} next={next} />
  ) : (
    <SignInForm onSwitch={() => setMode("join")} next={next} />
  );
}
