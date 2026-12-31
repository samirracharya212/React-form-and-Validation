"use client";

import Link from "next/link";
import { useValidatedForm } from "@/hooks/use-validated-form";
import { GENDERS, RegisterFields } from "@/validation/account";
import { SelectField, TextField } from "./field";

export function RegisterForm() {
  const { register, errors, submit, trigger, formState } = useValidatedForm(RegisterFields, { signsIn: true });
  const { touchedFields } = formState;

  return (
    <form noValidate onSubmit={submit}>
      {/* One column on phones, two from the "sm" width up. */}
      <div className="grid items-start gap-x-8 gap-y-6 sm:grid-cols-2">
        <TextField
          label="Full name"
          autoComplete="name"
          error={errors.fullName}
          {...register("fullName")}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
          {...register("email")}
        />
        <TextField
          label="Phone number"
          type="tel"
          autoComplete="tel"
          error={errors.phoneNumber}
          {...register("phoneNumber")}
        />
        <SelectField
          label="Gender"
          options={GENDERS}
          autoComplete="sex"
          error={errors.gender}
          {...register("gender")}
        />
        <div className="sm:col-span-2">
          <TextField
            label="Address"
            autoComplete="street-address"
            error={errors.address}
            {...register("address")}
          />
        </div>
        <TextField
          label="Password"
          type="password"
          autoComplete="new-password"
          hint="8 or more characters, with a capital letter and a number"
          error={errors.password}
          {...register("password", {
            // Changing the password can make "Confirm password" right or wrong,
            // so check that field again if the user has already visited it.
            onChange: () => {
              if (touchedFields.confirmPassword) trigger("confirmPassword");
            },
          })}
        />
        <TextField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword}
          {...register("confirmPassword")}
        />
      </div>
      <button className="button button-cream mt-9 w-full">Sign up</button>
      <p className="mt-5 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-link text-ink">
          Log in
        </Link>
      </p>
    </form>
  );
}
