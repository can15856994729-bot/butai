import type { Metadata } from "next";
import { PolicyLayout, type PolicySection } from "@/components/content/PolicyLayout";

export const metadata: Metadata = {
  title: "Shipping Policy — Butai",
  description:
    "Learn about Butai's shipping methods, delivery timeframes, international shipping, and free shipping thresholds.",
};

const sections: PolicySection[] = [
  {
    id: "processing",
    heading: "Order Processing",
    content: [
      "All orders are processed within 1–2 business days (Monday through Friday, excluding public holidays). Orders placed on weekends or holidays will be processed the next business day.",
      "You will receive an order confirmation email immediately after placing your order, and a separate shipping confirmation with tracking information once your order has been dispatched.",
      "Please ensure your shipping address is accurate at the time of purchase. Butai cannot be held responsible for orders shipped to incorrect addresses provided by the customer.",
    ],
  },
  {
    id: "domestic",
    heading: "Domestic Shipping (United States)",
    content: [
      "Standard Shipping (5–10 business days): $6.99 — Free on orders over $80.",
      "Expedited Shipping (2–4 business days): $14.99.",
      "Express Shipping (1–2 business days): $24.99.",
      "Business days exclude weekends and US federal holidays. Delivery times are estimates and may vary depending on carrier volume and your location.",
    ],
  },
  {
    id: "international",
    heading: "International Shipping",
    content: [
      "We ship to over 40 countries across North America, Europe, Australia, and parts of Asia. International shipping rates and estimated delivery windows are calculated at checkout based on your delivery address.",
      "Standard International (10–20 business days): from $12.99.",
      "Expedited International (5–10 business days): from $24.99.",
      "International shipments may be subject to import duties, taxes, and customs clearance fees levied by the destination country. These charges are the sole responsibility of the recipient and are not included in the order total or shipping fee.",
    ],
  },
  {
    id: "free-shipping",
    heading: "Free Shipping Threshold",
    content: [
      "Orders totaling $80 or more (before taxes and after any discounts) qualify for free standard shipping within the United States.",
      "Free shipping is automatically applied at checkout. The free shipping threshold applies to domestic US orders only.",
    ],
  },
  {
    id: "tracking",
    heading: "Tracking Your Order",
    content: [
      "A tracking number will be emailed to you once your order has shipped. You can use this number on the carrier's website (USPS, UPS, FedEx, or DHL depending on your region and shipping method) to monitor your shipment in real time.",
      "Tracking information may take up to 24 hours to become active after your shipping confirmation email is sent.",
      "You can also view your order status from the Order History section in your Butai account.",
    ],
  },
  {
    id: "lost-damaged",
    heading: "Lost or Damaged Shipments",
    content: [
      "If your order has not arrived within 5 business days of the estimated delivery date, please contact our support team at hello@butai.com with your order number. We will initiate an investigation with the carrier.",
      "If your package arrives damaged, please photograph the packaging and the damaged items before handling them further, then contact us within 48 hours of delivery. We will arrange a replacement or refund as appropriate.",
      "Butai is not liable for packages that are marked as delivered by the carrier but not received by the customer. In such cases, we recommend filing a report with your local post office or carrier, and checking with neighbors or your building's mail room.",
    ],
  },
  {
    id: "address-changes",
    heading: "Address Changes & Order Cancellations",
    content: [
      "Address changes may be possible within 1 hour of placing your order, before it enters our fulfillment process. Please contact hello@butai.com immediately if you need to make changes.",
      "Once an order has been dispatched, we are unable to redirect shipments. You would need to arrange redirection directly with the carrier.",
      "Order cancellations follow the same 1-hour window. After that point, you will need to return the order using our standard returns process.",
    ],
  },
];

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout
      title="Shipping Policy"
      lastUpdated="January 1, 2025"
      intro="We want your order to arrive quickly and safely. This policy covers everything you need to know about our shipping methods, timelines, and what to do if something goes wrong."
      sections={sections}
      relatedLinks={[
        { label: "Return Policy", href: "/policies/returns" },
        { label: "Privacy Policy", href: "/policies/privacy" },
        { label: "Terms of Service", href: "/policies/terms" },
        { label: "FAQ", href: "/faq" },
      ]}
    />
  );
}
