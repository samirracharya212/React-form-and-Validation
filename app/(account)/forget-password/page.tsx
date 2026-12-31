import type { Metadata } from "next";
import { ForgetPasswordForm } from "@/components/forget-password-form";

export const metadata: Metadata = { title: "Reset password" };

export default function ForgetPasswordPage() {
  return (
    <>
      <h1 className="text-4xl">Forgot your password?</h1>
      <p className="mt-2 mb-9 text-muted">Enter your account email to ask for a reset link.</p>
      <ForgetPasswordForm />
    </>
  );
}
