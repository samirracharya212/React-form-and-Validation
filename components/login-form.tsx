"use client";

import Link from "next/link";
import { useValidatedForm } from "@/hooks/use-validated-form";
import { LoginFields } from "@/validation/account";
import { TextField } from "./field";

export function LoginForm() {
  const { register, errors, submit } = useValidatedForm(LoginFields, { signsIn: true });

  return (
    <form noValidate onSubmit={submit} className="max-w-md space-y-6">
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email}
        {...register("email")}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete="current-password"
        error={errors.password}
        {...register("password")}
      />
      <p className="text-sm">
        <Link href="/forget-password" className="text-link">
          Forgot your password?
        </Link>
      </p>
      <div className="space-y-3">
        <button className="button button-cream w-full">Sign in</button>
        <Link href="/" className="button button-outline w-full">
          Continue as guest
        </Link>
      </div>
      <p className="text-center text-sm text-muted">
        Don’t have an account?{" "}
        <Link href="/register" className="text-link text-ink">
          Sign up
        </Link>
      </p>
    </form>
  );
}
