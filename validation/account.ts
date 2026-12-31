// One class per form. Each property is a field: its value here is the starting
// value, and the decorators above it are the rules.
//
// Rules run from the bottom up and stop at the first failure, so the most
// basic rule goes last.
import { IsEmail, IsIn, IsNotEmpty, Matches, MinLength } from "class-validator";
import { SameAs } from "./same-as";

export const GENDERS = ["Male", "Female", "Other"];

// \S means "any character that isn't a space", so spaces alone don't count.
const HAS_TEXT = /\S/;

export class RegisterFields {
  @Matches(HAS_TEXT, { message: "Full name is required" })
  fullName = "";

  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email = "";

  // 7 to 15 digits, with an optional + in front and spaces or dashes between.
  @Matches(/^\+?\d([\s-]?\d){6,14}$/, { message: "Enter a valid phone number" })
  @IsNotEmpty({ message: "Phone number is required" })
  phoneNumber = "";

  @Matches(HAS_TEXT, { message: "Address is required" })
  address = "";

  @IsIn(GENDERS, { message: "Gender is required" })
  gender = "";

  @Matches(/\d/, { message: "Add at least one number" })
  @Matches(/[A-Z]/, { message: "Add at least one capital letter" })
  @MinLength(8, { message: "Use at least 8 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password = "";

  @SameAs("password", { message: "Passwords do not match" })
  @IsNotEmpty({ message: "Please confirm your password" })
  confirmPassword = "";
}

export class LoginFields {
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email = "";

  @IsNotEmpty({ message: "Password is required" })
  password = "";
}

export class ForgetPasswordFields {
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email = "";
}
