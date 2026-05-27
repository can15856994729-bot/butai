import type { Metadata } from "next";
import { PolicyLayout, type PolicySection } from "@/components/content/PolicyLayout";

export const metadata: Metadata = {
  title: "Return & Exchange Policy — Butai",
  description:
    "Butai offers 30-day returns on unworn, unwashed items. Learn how to start a return or exchange.",
};

const sections: PolicySection[] = [
  {
    id: "overview",
    heading: "Return Overview",
    content: [
      "We want you to love what you ordered. If something isn't right, we accept returns within 30 days of the delivery date for eligible items.",
      "Items must be unworn, unwashed, and in their original condition with all tags attached. We inspect every returned item upon receipt. Items that do not meet these criteria will not be accepted and will be returned to the sender at their expense.",
    ],
  },
  {
    id: "eligibility",
    heading: "Eligible & Non-Eligible Items",
    content: [
      "Eligible for return: All full-price items in original condition with tags attached, within 30 days of delivery.",
      "Not eligible for return: Items marked 'FINAL SALE' at the time of purchase, items that have been worn, washed, or altered, items with missing tags or original packaging, and items purchased with a promotional code exceeding 30% off.",
      "Swimwear and undergarments are final sale for hygiene reasons and cannot be returned.",
    ],
  },
  {
    id: "how-to-return",
    heading: "How to Start a Return",
    content: [
      "1. Email hello@butai.com with the subject line 'Return — [Your Order Number]'. Include the item(s) you wish to return and the reason for return.",
      "2. Our team will respond within 24 business hours with a prepaid return shipping label (US domestic only) and instructions.",
      "3. Securely pack the item(s) in the original packaging if possible and attach the label.",
      "4. Drop off the package at the designated carrier location within 7 days of receiving your return label.",
      "International customers are responsible for return shipping costs and are advised to use a tracked shipping service.",
    ],
  },
  {
    id: "refunds",
    heading: "Refunds",
    content: [
      "Once we receive your return and confirm the item is in eligible condition (1–3 business days), a refund will be issued to your original payment method.",
      "Please allow 5–10 business days for the refund to appear in your account, depending on your bank or payment provider.",
      "Original shipping fees are non-refundable unless the return is due to a Butai error (wrong item shipped, damaged goods, etc.).",
      "You will receive an email notification when your refund has been processed.",
    ],
  },
  {
    id: "exchanges",
    heading: "Exchanges",
    content: [
      "We currently do not process direct exchanges. If you need a different size or color, we recommend the following process:",
      "1. Return your original item following the steps above.",
      "2. Place a new order for the item in the correct size or color.",
      "This ensures the fastest possible turnaround, as exchange availability cannot be guaranteed while a return is in transit.",
    ],
  },
  {
    id: "damaged-incorrect",
    heading: "Damaged or Incorrect Items",
    content: [
      "If you received a damaged item or the wrong product, please contact us within 48 hours of delivery at hello@butai.com. Include your order number and photos of the item.",
      "We will arrange a prepaid return label, a replacement shipment (subject to availability), or a full refund including original shipping — at no cost to you.",
    ],
  },
  {
    id: "international-returns",
    heading: "International Returns",
    content: [
      "International customers may return items within 30 days of delivery, subject to the same eligibility conditions above.",
      "Return shipping costs for international orders are the customer's responsibility. We strongly recommend using a tracked shipping service, as Butai cannot be held responsible for returns lost in transit.",
      "Duties and taxes paid on the original order are non-refundable by Butai. You may be able to reclaim these through your country's customs authority.",
    ],
  },
];

export default function ReturnsPolicyPage() {
  return (
    <PolicyLayout
      title="Return Policy"
      lastUpdated="January 1, 2025"
      intro="Your satisfaction matters. We offer a straightforward 30-day return window on eligible full-price items. Here's everything you need to know."
      sections={sections}
      relatedLinks={[
        { label: "Shipping Policy", href: "/policies/shipping" },
        { label: "Privacy Policy", href: "/policies/privacy" },
        { label: "Terms of Service", href: "/policies/terms" },
        { label: "Contact Us", href: "/contact" },
      ]}
    />
  );
}
