import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Butai",
  description:
    "Get in touch with the Butai team. We're here to help with orders, returns, product questions, and more.",
};

export default function ContactPage() {
  return <ContactForm />;
}
