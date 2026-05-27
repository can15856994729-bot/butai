import type { Metadata } from "next";
import { FaqClient } from "./FaqClient";

export const metadata: Metadata = {
  title: "FAQ — Butai",
  description:
    "Answers to common questions about Butai orders, shipping, returns, sizing, and payments.",
};

export default function FAQPage() {
  return <FaqClient />;
}
