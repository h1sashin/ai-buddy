"use server";

import z from "zod";
import { auth } from "@/lib/auth";
import { APIError } from "better-auth/api";

export type SignUpActionState = {
  errors?: {
    email?: string[];
    password?: string[];
    _form?: string[];
  };
  message?: string;
};

const SignUpSchema = z.object({
  email: z.string().min(1, "Email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default async function signUpAction(
  initialState: SignUpActionState,
  formData: FormData
): Promise<SignUpActionState> {
  const parsed = SignUpSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const { headers, response } = await auth.api.signUpEmail({
      body: {
        email: parsed.data.email,
        password: parsed.data.password,
        name: parsed.data.email.split("@")[0],
      },
      returnHeaders: true,
    });

    return {
      message: "Please check your email to verify your account.",
    };
  } catch (error: unknown) {
    if (error instanceof APIError) {
      const fieldErrors = (error as any).errors as
        | Record<string, string[]>
        | undefined;

      return {
        errors: {
          ...(fieldErrors ?? {}),
          _form: [error.message],
        },
      };
    }

    throw error;
  }
}
