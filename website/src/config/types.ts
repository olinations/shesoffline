/** A photograph or illustration, with the dimensions needed to prevent layout shift. */
export interface ImageAsset {
  /** Default source. For optimized photos this is the largest WebP rendition. */
  src: string;
  /** Width-described srcset for `src`'s format, e.g. "/a-640.webp 640w, /a-1280.webp 1280w". */
  srcSet?: string;
  /** Additional, more efficient formats offered to browsers that support them. */
  sources?: readonly { type: 'image/avif' | 'image/webp'; srcSet: string }[];
  /** Intrinsic dimensions (or aspect ratio) of the image. */
  width: number;
  height: number;
  /** Descriptive alternative text. Never leave empty for meaningful images. */
  alt: string;
  /**
   * Focal point kept in view when the image is cropped to fill a frame (CSS object-position),
   * e.g. '50% 20%' to keep a face near the top in frame.
   */
  focus?: string;
  /** True while this is a placeholder awaiting a real photograph. */
  placeholder?: boolean;
}

export type AnalyticsConfig =
  /** No analytics at all. The default. */
  | { provider: 'none' }
  /** Logs events to the browser console. For local development only. */
  | { provider: 'debug' }
  /**
   * Plausible Analytics (cookieless). `domain` is the site as registered in Plausible;
   * `apiHost` is https://plausible.io, or your self-hosted instance.
   */
  | { provider: 'plausible'; domain: string; apiHost: string };

export type PageKey = 'exclusive' | 'wishlist' | 'gifts' | 'style' | 'about';

export interface SiteConfig {
  brandName: string;
  creatorName: string;
  /** Bare domain, no protocol. */
  domain: string;
  /** Canonical origin, no trailing slash. */
  url: string;
  lang: string;
  locale: string;
  taglines: { primary: string; secondary: readonly string[] };
  themeColor: string;
  /**
   * When false, every page is served with `noindex` and no sitemap is generated.
   * This hides the site from search results; it does NOT make it private.
   */
  indexing: boolean;
  /** Feature flags: a disabled page is removed from routing, navigation and the sitemap. */
  pages: Record<PageKey, boolean>;
  analytics: AnalyticsConfig;
  social: { title: string; description: string; image: ImageAsset };
}

export interface LinksConfig {
  instagram: { url: string | null; handle: string | null };
  onlyFans: { url: string | null };
  /** The full external wishlist, e.g. a Throne profile. */
  wishlist: { providerName: string; url: string | null };
  gifting: {
    /** Display name of the monetary gifting provider, e.g. "Send a gift on …". */
    providerName: string | null;
    /** The provider's page where visitors choose an amount themselves. */
    url: string | null;
  };
  /** A dedicated creator inbox, never a personal address. Shown as an email icon. */
  email: string | null;
}

export interface Gift {
  /** Stable, unique, URL-safe id. Used in analytics; don't reuse ids. */
  id: string;
  name: string;
  /** Display price in major units (dollars, not cents); leave out to show no price. */
  price?: number;
  /** ISO 4217 code, e.g. "USD". */
  currency: string;
  /** This item on the gifting provider. The item is hidden in production until it's set. */
  url: string | null;
  available: boolean;
  /** Lower numbers come first. */
  order: number;
  /** A real product photo. Items with placeholder images are hidden in production. */
  image: ImageAsset;
}

export interface GiftAmount {
  id: string;
  amount: number;
  label: string;
  /**
   * Amount-specific link, ONLY if the provider officially supports one. Never construct
   * these by guessing URL parameters. Amounts without a link are not shown.
   */
  url: string | null;
}

/** One piece in a look, linked to a retailer (usually through an affiliate link). */
export interface StyleProduct {
  /** Unique within its look; used in analytics. */
  id: string;
  brand: string;
  name: string;
  /** Optional display price in major units. Omit if it changes often. */
  price?: number;
  currency?: string;
  /** Affiliate or retailer link. null shows a disabled button. */
  url: string | null;
}

/** An outfit or edit: a photo of Harmony wearing it, and the pieces in it. */
export interface StyleLook {
  /** Stable, unique, URL-safe id. Used in analytics. */
  id: string;
  title: string;
  /** A sentence or two in Harmony's voice. */
  description: string;
  image: ImageAsset;
  /** A link to shop the whole look at once (e.g. a collection page), if one exists. */
  shopAllUrl: string | null;
  /** Featured looks come first. */
  featured?: boolean;
  /** Lower numbers come first. */
  order: number;
  products: StyleProduct[];
}
