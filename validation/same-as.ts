import { ValidateBy, type ValidationOptions } from "class-validator";

/**
 * Custom rule: passes when the value equals another field of the same form.
 * class-validator has no built-in rule for comparing two fields.
 */
export function SameAs(otherField: string, options?: ValidationOptions) {
  return ValidateBy(
    {
      name: "sameAs",
      constraints: [otherField],
      validator: {
        validate: (value, args) => {
          const form = args?.object as Record<string, unknown>;
          return value === form[otherField];
        },
      },
    },
    options,
  );
}
