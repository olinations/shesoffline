/**
 * Every analytics event and its properties. All events record a click or a view
 * on this site. None of them means a payment, gift or subscription happened:
 * those complete on external providers, and only their dashboards can confirm them.
 *
 * Never add names, emails, Instagram usernames, payment details or full URLs here.
 */
export type HomepageCta = 'exclusive' | 'wishlist' | 'gifts' | 'style';
export type SocialPlacement = 'home' | 'footer';

export interface AnalyticsEventMap {
  page_view: Record<string, never>;
  /** Internal navigation from the homepage. */
  homepage_cta_click: { link_type: HomepageCta };
  // Outbound clicks. A click is only a click: it never means a subscription or gift happened.
  wishlist_item_click: { gift_id: string; amount?: number; currency: string };
  wishlist_provider_click: { link_type: 'full_wishlist' };
  gift_provider_click: {
    amount: number | 'any';
    currency: string;
    link_type: 'amount_link' | 'provider_link';
  };
  exclusive_link_click: { link_type: 'onlyfans' };
  style_product_click: { look_id: string; product_id: string | 'full_look' };
  instagram_link_click: { link_type: SocialPlacement };
  email_link_click: { link_type: SocialPlacement };
}

export type AnalyticsEventName = keyof AnalyticsEventMap;

/** What a provider receives: the event plus non-identifying context. */
export interface AnalyticsPayload {
  name: AnalyticsEventName;
  /** Origin + path + utm_* parameters only. */
  url: string;
  /** Referring hostname only, or null. */
  referrer: string | null;
  props: Record<string, string | number>;
}
