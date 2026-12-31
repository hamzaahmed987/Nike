import { redirect } from "next/navigation";

// Sign-in lives on the Join Us page now (one auth page).
export default function SignIn() {
  redirect("/JoinUs?mode=signin");
}
