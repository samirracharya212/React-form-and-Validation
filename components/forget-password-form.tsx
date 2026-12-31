"use client";

import Link from "next/link";
import { useValidatedForm } from "@/hooks/use-validated-form";
import { ForgetPasswordFields } from "@/validation/account";
import { TextField } from "./field";

export function ForgetPasswordForm() {
  const { register, errors, submit } = useValidatedForm(ForgetPasswordFields);

  return (
    <form noValidate onSubmit={submit} className="max-w-md space-y-6">
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email}
        {...register("email")}
      />
      <button className="button button-cream w-full">Request reset link</button>
      <p className="text-center text-sm text-muted">
        Remembered it?{" "}
        <Link href="/login" className="text-link text-ink">
          Sign in
        </Link>
      </p>
    </form>
  );
}
