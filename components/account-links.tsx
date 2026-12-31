"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut, useIsSignedIn } from "@/hooks/use-demo-session";

const linkStyle = "cursor-pointer py-3 underline-offset-4 hover:underline";

/** Header links: "Log out" when signed in, otherwise "Sign in" and "Sign up". */
export function AccountLinks() {
  const router = useRouter();
  const isSignedIn = useIsSignedIn();

  const logOut = () => {
    signOut();
    router.push("/login");
  };

  if (isSignedIn) {
    return (
      <button type="button" onClick={logOut} className={linkStyle}>
        Log out
      </button>
    );
  }

  return (
    <>
      <Link href="/login" className={linkStyle}>
        Sign in
      </Link>
      <Link href="/register" className={linkStyle}>
        Sign up
      </Link>
    </>
  );
}
