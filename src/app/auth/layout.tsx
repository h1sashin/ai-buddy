import { Card, CardContent } from "@/components/ui/card";
import { FieldDescription } from "@/components/ui/field";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { PropsWithChildren } from "react";
import { isAfter } from "date-fns";
import { redirect } from "next/navigation";

type Props = {} & PropsWithChildren;

export default async function AuthLayout({ children }: Props) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session && isAfter(new Date(session.session.expiresAt || 0), new Date()))
    redirect("/dashboard");

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <div className="flex flex-col gap-6">
          <Card className="overflow-hidden p-0">
            <CardContent className="grid p-0 md:grid-cols-2">
              {children}
              <div className="bg-muted relative hidden md:block">
                <img
                  src="/placeholder.svg"
                  alt="Image"
                  className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                />
              </div>
            </CardContent>
          </Card>
          <FieldDescription className="px-6 text-center">
            By clicking continue, you agree to our{" "}
            <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
          </FieldDescription>
        </div>
      </div>
    </div>
  );
}
