/**
 * Every analytics event and its properties. All events record a click or a view
 * on this site. None of them means a payment, gift or subscription happened:
 * those complete on external providers, and only their dashboards can confirm them.
 *
 * Never add names, emails, Instagram usernames, payment details or full URLs here.
 */
export type HomepageCta = 'exclusive' | 'wishlist' | 'gifts';

export interface AnalyticsEventMap {
  page_view: Record<string, never>;
  homepage_cta_click: { link_type: HomepageCta };
  wishlist_view: Record<string, never>;
  wishlist_item_click: { gift_id: string; amount: number; currency: string };
  wishlist_provider_click: { link_type: 'full_wishlist' };
  gift_amount_selected: { amount: number | 'custom'; currency: string };
  gift_provider_click: {
    amount: number | 'custom';
    currency: string;
    link_type: 'amount_link' | 'provider_link';
  };
  exclusive_link_click: { link_type: 'onlyfans' };
  instagram_link_click: { link_type: 'home' | 'footer' | 'contact' };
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
