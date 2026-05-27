import type { Metadata } from "next";
import { PolicyLayout, type PolicySection } from "@/components/content/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms of Service — Butai",
  description:
    "Butai's Terms of Service govern the use of our website and the purchase of our products. Please read carefully before placing an order.",
};

const sections: PolicySection[] = [
  {
    id: "acceptance",
    heading: "Acceptance of Terms",
    content: [
      "By accessing or using the Butai website (butai.com), creating an account, or placing an order, you agree to be bound by these Terms of Service ('Terms') and our Privacy Policy.",
      "If you do not agree with any part of these Terms, please do not use our website or services.",
      "We reserve the right to update these Terms at any time. Continued use of the website after changes are posted constitutes acceptance of the revised Terms.",
    ],
  },
  {
    id: "eligibility",
    heading: "Eligibility",
    content: [
      "To use our website and make purchases, you must be at least 18 years of age or the age of majority in your jurisdiction, whichever is greater.",
      "By using our website, you represent and warrant that you meet this requirement and that you have the legal right and capacity to enter into a binding contract.",
    ],
  },
  {
    id: "products",
    heading: "Products & Pricing",
    content: [
      "All product descriptions, images, and pricing are as accurate as possible, but we reserve the right to correct errors and update information at any time without prior notice.",
      "Prices are displayed in US Dollars (USD) and are subject to change. Applicable taxes and shipping fees are calculated and disclosed at checkout.",
      "We reserve the right to refuse or cancel orders at our discretion, including in cases of pricing errors, suspected fraud, or stock unavailability. If an order is cancelled after payment, a full refund will be issued.",
    ],
  },
  {
    id: "orders",
    heading: "Orders & Payment",
    content: [
      "An order confirmation email does not constitute acceptance of your order. The contract between you and Butai is formed when your order is dispatched (shipping confirmation sent).",
      "We accept payment via major credit/debit cards and PayPal. All transactions are processed securely. By providing payment information, you represent that you are authorized to use the payment method.",
      "In the event of a disputed charge, please contact us at hello@butai.com before initiating a chargeback with your bank. We will work to resolve the issue promptly.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "Intellectual Property",
    content: [
      "All content on this website — including text, graphics, logos, images, product designs, and software — is the property of Butai GmbH and is protected by applicable intellectual property laws.",
      "You may not reproduce, distribute, modify, create derivative works from, publicly display, or commercially exploit any content from our website without our express written permission.",
      "If you believe your intellectual property rights have been infringed, please contact legal@butai.com.",
    ],
  },
  {
    id: "user-conduct",
    heading: "Prohibited Conduct",
    content: [
      "You agree not to use our website to: (a) violate any applicable laws or regulations; (b) transmit any harmful, offensive, or fraudulent content; (c) interfere with or disrupt the security or functionality of the website; (d) attempt to gain unauthorized access to any system or account; or (e) engage in any data scraping or automated access without permission.",
      "Violation of these prohibitions may result in immediate termination of your account and access to our website.",
    ],
  },
  {
    id: "disclaimer",
    heading: "Disclaimer of Warranties",
    content: [
      "Our website and products are provided 'as is' and 'as available' without any warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement.",
      "We do not warrant that our website will be uninterrupted, error-free, or free of viruses or other harmful components.",
    ],
  },
  {
    id: "liability",
    heading: "Limitation of Liability",
    content: [
      "To the maximum extent permitted by law, Butai GmbH shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of (or inability to use) our website or products.",
      "Our total liability to you for any claim arising from these Terms or your use of our services shall not exceed the amount you paid for the applicable order.",
      "Some jurisdictions do not allow the exclusion of certain warranties or limitations of liability, so some of the above may not apply to you.",
    ],
  },
  {
    id: "governing-law",
    heading: "Governing Law & Disputes",
    content: [
      "These Terms are governed by the laws of Germany, without regard to conflict of law principles. The courts of Berlin, Germany shall have exclusive jurisdiction over any disputes arising from these Terms.",
      "For EU consumers, nothing in these Terms affects your statutory rights under applicable consumer protection laws.",
      "We encourage you to contact us at hello@butai.com before pursuing any formal legal action — most issues can be resolved quickly and amicably.",
    ],
  },
  {
    id: "contact",
    heading: "Contact Information",
    content: [
      "If you have any questions about these Terms of Service, please contact us at:",
      "Butai GmbH, Berlin, Germany",
      "Email: legal@butai.com",
      "Support: hello@butai.com",
    ],
  },
];

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms of Service"
      lastUpdated="January 1, 2025"
      intro="These Terms govern your use of the Butai website and your purchase of Butai products. Please read them carefully before placing an order."
      sections={sections}
      relatedLinks={[
        { label: "Privacy Policy", href: "/policies/privacy" },
        { label: "Shipping Policy", href: "/policies/shipping" },
        { label: "Return Policy", href: "/policies/returns" },
        { label: "Contact Us", href: "/contact" },
      ]}
    />
  );
}
