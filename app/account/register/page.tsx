import type { Metadata } from "next";
import { RegisterForm } from "./RegisterForm";

export const metadata: Metadata = {
  title: "Create Account — Butai",
  description:
    "Join Butai to track orders, save wishlist items, and get early access to new drops.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
