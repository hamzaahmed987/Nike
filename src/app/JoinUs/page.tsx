import { redirect } from "next/navigation";

// Joining now lives on the Sign In page (one auth page, two modes).
export default function JoinUs() {
  redirect("/SignIn?mode=join");
}
