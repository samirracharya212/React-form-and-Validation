import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <h1 className="text-4xl">Sign in</h1>
      <p className="mt-2 mb-9 text-muted">Save favourites and track orders.</p>
      <LoginForm />
    </>
  );
}
