import { sortGifts } from '../lib/gifts.ts';
import { safeExternalUrl } from '../lib/links.ts';
import { giftAmounts, gifts } from './gifts.ts';
import { legalStatus } from './legal.ts';
import { previewUnfinished } from './preview.ts';
import { site } from './site.ts';

/**
 * What the public site shows. The three destinations and their pages are always
 * present (unless switched off in `site.pages`); only their external buttons are
 * disabled until the matching URL is configured. The legal page is published once
 * the owner has reviewed it, and is visible in preview mode before that.
 */
export const features = {
  exclusive: site.pages.exclusive,
  wishlist: site.pages.wishlist,
  gifts: site.pages.gifts,
  style: site.pages.style,
  about: site.pages.about,
  legal: (legalStatus.reviewed && legalStatus.lastUpdated !== null) || previewUnfinished,
};

/** Wishlist items to display, in order. Items without a link show a disabled button. */
export const wishlistGifts = sortGifts(gifts.filter((gift) => gift.available));

/** Suggested amounts the provider supports with their own link, with that link validated. */
export const linkedGiftAmounts = giftAmounts.flatMap((option) => {
  const href = safeExternalUrl(option.url);
  return href ? [{ ...option, href }] : [];
});
