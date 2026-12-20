import { links } from './links.ts';
import { site } from './site.ts';
import type { AnalyticsConfig, LinksConfig, SiteConfig } from './types.ts';

/**
 * The privacy notice and website terms, generated from the site's actual configuration
 * so they stay accurate when analytics or providers change. They are not legal advice.
 *
 * The page stays off the public site until the owner has reviewed the text: set
 * `reviewed: true` and `lastUpdated`. Until then it is visible in preview mode only.
 */
export const legalStatus = {
  reviewed: false,
  /** e.g. '1 January 2027'. Shown at the top of the page. */
  lastUpdated: null as string | null,
};

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

function analyticsParagraph(analytics: AnalyticsConfig): string {
  if (analytics.provider === 'plausible') {
    return 'This site uses Plausible Analytics, a cookieless service, to count page views and link clicks in aggregate, together with campaign tags in the link you followed (such as utm_source=instagram) and the domain of the site that referred you. It is designed not to identify individual visitors, and receives no names, email addresses, usernames or payment details. A click on an external link is recorded only as a click; this site never learns whether you subscribed, bought or sent anything.';
  }
  return 'This site does not use analytics or any other tracking tools.';
}

function providerNames(external: LinksConfig): string[] {
  return [
    external.instagram.url && 'Instagram',
    external.onlyFans.url && 'OnlyFans',
    external.wishlist.url && external.wishlist.providerName,
    external.gifting.url && external.gifting.providerName,
  ].filter((name): name is string => Boolean(name));
}

export function privacyNotice(
  config: SiteConfig = site,
  external: LinksConfig = links,
): LegalSection[] {
  const providers = providerNames(external);
  return [
    {
      heading: 'What this site collects',
      paragraphs: [
        `${config.brandName} is ${config.creatorName}’s personal website. It has no accounts, forms, comments or checkout, and never asks for your name, address or payment details.`,
        analyticsParagraph(config.analytics),
        'The site sets no cookies and stores nothing in your browser. Fonts and images are served from this site.',
      ],
    },
    {
      heading: 'Hosting',
      paragraphs: [
        'The site is hosted by Cloudflare, which processes technical information such as your IP address and browser type to deliver the site and protect it from abuse, under its own privacy policy.',
      ],
    },
    {
      heading: 'Other sites and payments',
      paragraphs: [
        `${providers.length > 0 ? `Links to ${providers.join(', ')} take you` : 'External links take you'} to services this site doesn’t control; their own terms and privacy policies apply there. Gifts and payments are completed entirely on the provider’s site, and this site never sees your card details. Depending on the provider, the recipient may see details you choose to share, such as a name or message.`,
        'Some shopping links are affiliate links. When you follow one, the retailer or its affiliate network may use cookies on its own site to credit a purchase; this site itself sets none.',
      ],
    },
    ...(external.email
      ? [
          {
            heading: 'Questions',
            paragraphs: [
              `If you email ${external.email}, your address and message are used only to reply. Privacy questions can be sent to the same address.`,
            ],
          },
        ]
      : []),
  ];
}

export function websiteTerms(config: SiteConfig = site): LegalSection[] {
  return [
    {
      heading: 'Photos and content',
      paragraphs: [
        `Photographs, text and branding on this site belong to ${config.creatorName} or are used with permission. Please don’t copy, republish or alter them without permission.`,
      ],
    },
    {
      heading: 'Gifts are voluntary',
      paragraphs: [
        'Gifts are always appreciated and never expected. A gift does not buy any content, service, communication or anything else, and nothing is promised in return.',
      ],
    },
    {
      heading: 'Payments and other sites',
      paragraphs: [
        'Gifts and payments are processed by third-party providers under their own terms, including refunds and cancellations. Prices shown here are a guide; the provider shows the final amount. External links lead to services this site doesn’t control, some of them for adults aged 18 and over only.',
        `Some shopping links are affiliate links: ${config.creatorName} may earn a commission on purchases made through them, at no extra cost to you.`,
      ],
    },
    {
      heading: 'Availability',
      paragraphs: [
        'The site is provided as it is, and may change or be unavailable from time to time. These terms may be updated; the current version is always on this page.',
      ],
    },
  ];
}
