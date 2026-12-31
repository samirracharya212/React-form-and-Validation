import { useState } from "react";
import { useRouter } from "next/navigation";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, type DefaultValues, type FieldValues } from "react-hook-form";
import { signIn } from "./use-demo-session";

/**
 * Connects react-hook-form (state) to a class-validator class (rules).
 * Every form in the app uses this hook, so they all behave the same way.
 * With `signsIn: true`, a successful submit also signs in and opens the homepage.
 */
export function useValidatedForm<Fields extends FieldValues>(
  FieldsClass: new () => Fields,
  { signsIn = false } = {},
) {
  const router = useRouter();

  // useState with a function runs it once, on the first render only.
  const [setup] = useState(() => ({
    // stopAtFirstError: report one problem per field, in the order the rules run.
    resolver: classValidatorResolver(FieldsClass, { validator: { stopAtFirstError: true } }),
    defaultValues: { ...new FieldsClass() } as DefaultValues<Fields>,
  }));

  // onTouched: check a field when the user leaves it, then on every keystroke.
  const form = useForm<Fields>({ ...setup, mode: "onTouched" });

  // handleSubmit calls this function only when every rule passes.
  const submit = form.handleSubmit(() => {
    form.reset();
    if (signsIn) {
      signIn();
      router.push("/");
    } else {
      alert("Ready to send to backend");
    }
  });

  return { ...form, errors: form.formState.errors, submit };
}
