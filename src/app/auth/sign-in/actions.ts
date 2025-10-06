"use server";

import { auth } from "@/lib/auth";
import z from "zod";
import { APIError } from "better-auth/api";
import { redirect } from "next/navigation";

export type SignInActionState = {
  errors?: {
    email?: string[];
    password?: string[];
    _form?: string[];
  };
  message?: string;
};

const SignInSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export default async function signInAction(
  _prevState: SignInActionState,
  formData: FormData
): Promise<SignInActionState> {
  const validated = SignInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    await auth.api.signInEmail({
      body: {
        email: validated.data.email,
        password: validated.data.password,
      },
    });

    redirect("/dashboard");
  } catch (error: unknown) {
    if (error instanceof APIError) {
      return {
        errors: {
          _form: [error.message],
        },
      };
    }

    throw error;
  }
}
