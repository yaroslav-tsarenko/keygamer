import { COMPANY, SITE, POLICY } from "@/lib/site-config";

export interface LegalSection {
  heading: string;
  body: string[];
}
export interface LegalDoc {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const UPDATED = "2026-08-26";
const entity = `${COMPANY.legalName} (registration number ${COMPANY.regNumber}), ${COMPANY.address}`;

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  terms: {
    slug: "terms",
    title: "Terms of Service",
    updated: UPDATED,
    intro: `These terms govern your use of ${SITE.name}, operated by ${entity}. By creating an account or placing an order you agree to them.`,
    sections: [
      { heading: "1. Who we are", body: [`${SITE.name} is a trading name of ${COMPANY.legalName}. You can reach us at ${COMPANY.email}.`] },
      { heading: "2. Digital products", body: ["We sell activation keys for digital games and related content. Keys are delivered electronically to your email and account library.", "Each key is sold once. A key that has been revealed or redeemed cannot be re-sold or returned."] },
      { heading: "3. Accounts", body: ["You must provide accurate registration details and keep your credentials secure. You are responsible for activity under your account.", "We do not serve customers in sanctioned territories."] },
      { heading: "4. Orders and delivery", body: [`Delivery is ${POLICY.deliveryTime.toLowerCase()}. Pre-orders are delivered on the product's release day.`, "Prices are shown in your selected currency (EUR, GBP or USD) and confirmed at checkout."] },
      { heading: "5. Refunds", body: [`Unredeemed keys can be refunded within ${POLICY.refundDays} days. See the Returns & Refunds policy for details.`] },
      { heading: "6. Liability", body: ["We provide the service with reasonable care. To the extent permitted by law, our liability for any order is limited to the amount you paid for it."] },
      { heading: "7. Contact", body: [`Questions about these terms: ${COMPANY.email}.`] },
    ],
  },
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    updated: UPDATED,
    intro: `This policy explains how ${entity} collects and uses your personal data as the data controller.`,
    sections: [
      { heading: "1. Data we collect", body: ["Account data: name, email, phone, date of birth and address you provide at registration.", "Order data: items purchased, amounts, and delivery email.", "Technical data: cookies needed for your cart, currency and session."] },
      { heading: "2. Why we use it", body: ["To create and secure your account, deliver keys, issue invoices, provide support and meet legal and accounting obligations."] },
      { heading: "3. Legal basis", body: ["Performance of our contract with you, our legitimate interests in running the shop, and compliance with law."] },
      { heading: "4. Sharing", body: ["We share data only with processors that help us operate — payment and email providers and our key supplier — under appropriate safeguards. We never sell your data."] },
      { heading: "5. Retention", body: ["We keep account and order records for as long as your account is active and as required by tax law, then delete them."] },
      { heading: "6. Your rights", body: [`You can access, correct, export or delete your data, and object to processing. Contact ${COMPANY.email}.`] },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Policy",
    updated: UPDATED,
    intro: `${SITE.name} uses a small number of cookies to make the shop work.`,
    sections: [
      { heading: "1. Essential cookies", body: ["Session, cart and currency cookies are required for the site to function and cannot be switched off."] },
      { heading: "2. Analytics", body: ["We may use privacy-friendly analytics to understand aggregate usage. These are only set with your consent."] },
      { heading: "3. Managing cookies", body: ["Use the cookie banner to accept or decline non-essential cookies, or clear cookies in your browser at any time."] },
    ],
  },
  payment: {
    slug: "payment",
    title: "Payment Policy",
    updated: UPDATED,
    intro: `All payments are processed securely. ${COMPANY.merchantOfRecord} is the Merchant of Record for your purchase.`,
    sections: [
      { heading: "1. Accepted methods", body: ["We accept major debit and credit cards (Visa, Mastercard). Card processing is PCI DSS compliant."] },
      { heading: "2. Currency", body: ["You can pay in EUR, GBP or USD. The amount is converted from our EUR base price and shown before you confirm."] },
      { heading: "3. Fees", body: [`We charge no service fee — the price you see is the price you pay (${POLICY.serviceFeePct}% service fee).`] },
      { heading: "4. Taxes", body: ["Applicable VAT on digital services is handled by the Merchant of Record and reflected in your invoice."] },
      { heading: "5. Merchant of Record", body: [`${COMPANY.merchantOfRecord}, ${COMPANY.address}.`] },
    ],
  },
  returns: {
    slug: "returns",
    title: "Returns & Refunds",
    updated: UPDATED,
    intro: "Because game keys are digital, specific rules apply to refunds.",
    sections: [
      { heading: "1. Unredeemed keys", body: [`You may request a refund within ${POLICY.refundDays} days of purchase if the key has not been revealed or redeemed.`] },
      { heading: "2. Faulty keys", body: ["If a key fails to activate, contact support with your order number. We verify and replace or refund it."] },
      { heading: "3. Redeemed keys", body: ["Once a key has been revealed or activated it cannot be returned, as it cannot be re-sold."] },
      { heading: "4. How to request", body: [`Email ${COMPANY.email} with your order number. Refunds return to your original payment method.`] },
    ],
  },
  warranty: {
    slug: "warranty",
    title: "Warranty",
    updated: UPDATED,
    intro: POLICY.warranty + ".",
    sections: [
      { heading: "1. Key guarantee", body: ["Every key is sourced from verified suppliers and checked before dispatch."] },
      { heading: "2. If a key fails", body: [`Contact ${COMPANY.email} with your order number and we will replace the key or refund you.`] },
      { heading: "3. Support hours", body: [`Support is available ${POLICY.supportHours}.`] },
    ],
  },
};

export const LEGAL_SLUGS = Object.keys(LEGAL_DOCS);
