import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign In — Butai",
  description: "Sign in to your Butai account to view orders and manage your profile.",
};

export default function LoginPage() {
  return <LoginForm />;
}
