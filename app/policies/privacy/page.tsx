import type { Metadata } from "next";
import { PolicyLayout, type PolicySection } from "@/components/content/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — Butai",
  description:
    "Butai's privacy policy explains how we collect, use, and protect your personal data in compliance with GDPR and applicable privacy laws.",
};

const sections: PolicySection[] = [
  {
    id: "introduction",
    heading: "Introduction",
    content: [
      "Butai GmbH ('Butai', 'we', 'us', or 'our') is committed to protecting your personal information and your right to privacy.",
      "This Privacy Policy explains what data we collect, how we use it, who we share it with, and what rights you have regarding your personal information. It applies to all information collected through our website (butai.com) and any related services.",
      "By using our website, you agree to the collection and use of information in accordance with this policy.",
    ],
  },
  {
    id: "data-collected",
    heading: "Information We Collect",
    content: [
      "Personal identification information: name, email address, phone number, and billing/shipping address — collected when you create an account, place an order, or contact us.",
      "Payment information: We do not store your full credit card details. Payment processing is handled by PCI-DSS compliant third-party processors (e.g., Stripe). We only receive a tokenized representation of your payment method.",
      "Transaction data: details about purchases you've made, including items, amounts, and dates.",
      "Technical data: IP address, browser type and version, time zone, operating system, and device type — collected automatically via cookies and server logs when you visit our site.",
      "Usage data: pages visited, links clicked, search queries entered on our site, and referral source.",
      "Marketing preferences: your preferences for receiving communications from us, collected via account settings or newsletter sign-up.",
    ],
  },
  {
    id: "how-we-use",
    heading: "How We Use Your Information",
    content: [
      "To fulfill orders: process transactions, arrange shipping, send order confirmations and tracking information.",
      "To manage your account: create and maintain your Butai account, enable order history access, and provide customer support.",
      "To communicate with you: send transactional emails (order confirmation, shipping updates, return status) and, if you've opted in, marketing communications and promotions.",
      "To improve our services: analyze how visitors use our website, identify trends, and improve our product offerings and user experience.",
      "To prevent fraud: monitor for suspicious activity and protect against unauthorized transactions.",
      "To comply with legal obligations: retain records as required by law, respond to legal requests from competent authorities.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies & Tracking",
    content: [
      "We use cookies and similar tracking technologies to enhance your experience on our website.",
      "Essential cookies: necessary for the site to function (shopping cart, session management). These cannot be disabled.",
      "Analytics cookies: help us understand how visitors interact with our site (e.g., Google Analytics). These are anonymized and do not personally identify you.",
      "Marketing cookies: used to deliver relevant advertisements. These are only activated with your consent.",
      "You can control cookie settings in your browser preferences or through our cookie consent banner. Note that disabling certain cookies may affect site functionality.",
    ],
  },
  {
    id: "data-sharing",
    heading: "How We Share Your Data",
    content: [
      "We do not sell your personal information to third parties.",
      "Service providers: we share necessary data with trusted third parties who help us operate our business — including shipping carriers (DHL, UPS, USPS), payment processors (Stripe), email platforms (Klaviyo), and analytics providers (Google Analytics). These parties are contractually bound to protect your data.",
      "Legal requirements: we may disclose your information if required to do so by law or in response to valid requests by public authorities.",
      "Business transfers: in the event of a merger, acquisition, or sale of all or a portion of our assets, your personal data may be transferred as part of that transaction.",
    ],
  },
  {
    id: "your-rights",
    heading: "Your Privacy Rights",
    content: [
      "Depending on your location, you may have the following rights under GDPR (EU/UK) or applicable privacy laws:",
      "Right to access: request a copy of the personal data we hold about you.",
      "Right to rectification: request that we correct inaccurate or incomplete data.",
      "Right to erasure ('right to be forgotten'): request deletion of your personal data, subject to certain exceptions (e.g., legal obligations).",
      "Right to restrict processing: request that we limit how we use your data.",
      "Right to data portability: request your data in a machine-readable format.",
      "Right to object: object to processing of your data for marketing purposes.",
      "To exercise any of these rights, email privacy@butai.com. We will respond within 30 days.",
    ],
  },
  {
    id: "data-retention",
    heading: "Data Retention",
    content: [
      "We retain personal data for as long as necessary to fulfill the purposes outlined in this policy.",
      "Order and transaction data is retained for 7 years to comply with tax and accounting obligations.",
      "Account data is retained for as long as your account is active. You may request account deletion at any time.",
      "Marketing data is retained until you unsubscribe or request deletion.",
    ],
  },
  {
    id: "security",
    heading: "Data Security",
    content: [
      "We implement industry-standard technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.",
      "Our website uses SSL/TLS encryption for all data transmissions. Access to personal data is restricted to authorized Butai staff on a need-to-know basis.",
      "No method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.",
    ],
  },
  {
    id: "updates",
    heading: "Policy Updates",
    content: [
      "We may update this Privacy Policy from time to time. When we do, we will revise the 'Last Updated' date at the top of this page.",
      "For material changes, we will notify you via email (if you have an account) or by placing a prominent notice on our website.",
      "Your continued use of our website after any changes constitutes your acceptance of the revised policy.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      lastUpdated="January 1, 2025"
      intro="We take your privacy seriously. This policy explains how Butai collects, uses, and protects your personal information — and what control you have over it."
      sections={sections}
      relatedLinks={[
        { label: "Terms of Service", href: "/policies/terms" },
        { label: "Shipping Policy", href: "/policies/shipping" },
        { label: "Return Policy", href: "/policies/returns" },
        { label: "Contact Us", href: "/contact" },
      ]}
    />
  );
}
