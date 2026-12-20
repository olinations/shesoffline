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

export type PageKey = 'exclusive' | 'wishlist' | 'gifts' | 'about';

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
  wishlist: { providerName: string; url: string | null };
  gifting: {
    /** Display name of the monetary gifting provider, e.g. shown as "Continue to …". */
    providerName: string | null;
    /** General gifting page where the visitor chooses an amount themselves. */
    url: string | null;
    /** Only true if the provider lets visitors enter their own amount. */
    supportsCustomAmount: boolean;
  };
  /** Public contact address. Use a dedicated inbox, not a personal address. */
  contactEmail: string | null;
}

export type GiftCategory = 'fashion' | 'beauty' | 'luxury' | 'little-luxuries';

export interface Gift {
  /** Stable, unique, URL-safe id. Used in analytics; don't reuse ids. */
  id: string;
  name: string;
  description?: string;
  /** Display price in major units (dollars, not cents). */
  price: number;
  /** ISO 4217 code, e.g. "USD". */
  currency: string;
  category: GiftCategory;
  /** Link to this gift on the gifting provider. null until a real link exists. */
  url: string | null;
  available: boolean;
  /** Featured gifts are shown larger and first. */
  featured?: boolean;
  /**
   * Only set when the provider genuinely supports group contributions for this item.
   * Changes the call to action from "Gift this" to "Contribute".
   */
  contributions?: boolean;
  /** Lower numbers come first. */
  order: number;
  image: ImageAsset;
}

export interface GiftAmount {
  id: string;
  amount: number;
  label: string;
  /**
   * Amount-specific link, ONLY if the provider officially supports one.
   * Never construct these by guessing URL parameters. null falls back to the general link.
   */
  url: string | null;
}
