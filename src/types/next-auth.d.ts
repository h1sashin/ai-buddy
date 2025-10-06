import { User } from "@prisma/client";
import { DefaultSession } from "next-auth";

export interface CustomUser extends Omit<User, "password"> {}

declare module "next-auth" {
  interface Session {
    user: CustomUser & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    user?: CustomUser;
  }
}
