import { redirect } from "next/navigation";

/**
 * Sierra Fish & Pets Gift Cards
 * All gift card purchases are routed through our official Factor4 portal:
 * https://sierrafishandpets.webgiftcardsales.com
 * This ensures gift cards can be scanned and redeemed in our physical store in Renton.
 */
export default function GiftCardsPage() {
  redirect("https://sierrafishandpets.webgiftcardsales.com");
}
