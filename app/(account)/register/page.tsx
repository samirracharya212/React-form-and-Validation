import type { Metadata } from "next";
import { RegisterForm } from "@/components/register-form";

export const metadata: Metadata = { title: "Sign up" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-4xl">Create an account</h1>
      <p className="mt-2 mb-9 text-muted">Save favourites and track orders.</p>
      <RegisterForm />
    </>
  );
}
