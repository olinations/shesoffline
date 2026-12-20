import { links } from './links.ts';
import { site } from './site.ts';
import type { AnalyticsConfig, LinksConfig, SiteConfig } from './types.ts';

/**
 * DRAFT legal templates, generated from the site's actual configuration so they stay
 * accurate when analytics or providers change. They are a starting point, not legal
 * advice: have them reviewed, fill in every [bracketed] item, then set `draft: false`.
 */
export const legalStatus = {
  draft: true,
  /** e.g. '1 January 2027'. Shown once the documents are no longer drafts. */
  lastUpdated: null as string | null,
};

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

const OWNER_TODO = '[Owner to complete]';

function analyticsParagraphs(analytics: AnalyticsConfig): string[] {
  if (analytics.provider === 'plausible') {
    return [
      'We use Plausible Analytics, a cookieless analytics service, to understand how the site is used in aggregate: which pages are viewed, which links are clicked, the campaign tags in the link you followed (for example utm_source=instagram), and the domain of the website that referred you.',
      'Plausible does not use cookies and is designed not to identify individual visitors. We do not send it names, email addresses, Instagram usernames or payment information. A click on an external link is recorded as a click only; we do not learn whether you subscribed, bought or sent anything.',
    ];
  }
  return ['This site does not currently use any analytics or tracking tools.'];
}

export function privacyPolicy(
  config: SiteConfig = site,
  external: LinksConfig = links,
): LegalSection[] {
  const destinations = [
    external.instagram.url && 'Instagram',
    external.onlyFans.url && 'OnlyFans',
    external.wishlist.url && external.wishlist.providerName,
    external.gifting.url && (external.gifting.providerName ?? 'our gifting provider'),
  ].filter(Boolean);

  return [
    {
      heading: 'Who we are',
      paragraphs: [
        `${config.domain} (“${config.brandName}”) is the personal website of ${config.creatorName}. ${OWNER_TODO}: name of the person or business responsible for this site, and how privacy requests can be sent.`,
      ],
    },
    {
      heading: 'What we collect',
      paragraphs: [
        'This site has no accounts, sign-up forms, comments or checkout. We do not ask for your name, email address, address or payment details.',
        'If you choose to email us, we receive your email address and whatever you include in your message, and use them only to reply.',
      ],
    },
    { heading: 'Analytics', paragraphs: analyticsParagraphs(config.analytics) },
    {
      heading: 'Cookies and storage',
      paragraphs: [
        'This site does not set cookies and does not use your browser’s local storage. Fonts and images are served from this site, not from third-party services.',
      ],
    },
    {
      heading: 'Hosting',
      paragraphs: [
        'The site is hosted on Cloudflare. As with any web host, Cloudflare processes technical information such as IP addresses to deliver the site and protect it from abuse, under its own privacy policy.',
      ],
    },
    {
      heading: 'Gifts, payments and external sites',
      paragraphs: [
        destinations.length > 0
          ? `This site links to ${destinations.join(', ')}. When you follow those links you leave this site, and that service’s own terms and privacy policy apply.`
          : 'This site may link to external services. When you follow those links you leave this site, and that service’s own terms and privacy policy apply.',
        'Gifts and payments are completed entirely on the provider’s website. We never see or store your card or payment details. Depending on the provider’s settings, it may share some details with the recipient, such as a name or message you choose to include.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'This site is not directed at children. Some external links lead to services restricted to adults aged 18 and over.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        `${OWNER_TODO}: depending on where you and your visitors are located, privacy laws may give visitors rights to access or delete their information. Describe how to exercise them, once reviewed.`,
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'If this policy changes, the updated version will be posted on this page with a new date.',
      ],
    },
  ];
}

export function termsOfUse(config: SiteConfig = site): LegalSection[] {
  return [
    {
      heading: 'About this site',
      paragraphs: [
        `${config.brandName} is the personal lifestyle website of ${config.creatorName}. By using it you agree to these terms. ${OWNER_TODO}: name of the person or business that operates this site.`,
      ],
    },
    {
      heading: 'Using the site',
      paragraphs: [
        'Please use the site lawfully and kindly. Don’t attempt to disrupt it, gain unauthorized access to it, or collect information from it by automated means.',
      ],
    },
    {
      heading: 'Photographs and content',
      paragraphs: [
        `All photographs, text and branding on this site belong to ${config.creatorName} or are used with permission. Please don’t copy, republish or alter them without written permission.`,
      ],
    },
    {
      heading: 'Gifts',
      paragraphs: [
        'Gifts are voluntary and are always appreciated, never expected. A gift does not purchase any content, service, communication or other consideration, and nothing is promised in return.',
        'Gifts and payments are handled by third-party providers under their own terms, including their policies on refunds and cancellations. This site does not process payments.',
        'Prices shown on this site are a guide only; the provider shows the final price.',
      ],
    },
    {
      heading: 'External links',
      paragraphs: [
        'This site links to services we don’t control, including platforms restricted to adults aged 18 and over. Their content and terms are their own responsibility.',
      ],
    },
    {
      heading: 'No warranty',
      paragraphs: [
        `The site is provided “as is”. ${OWNER_TODO}: limitation of liability wording, once reviewed by a qualified adviser.`,
      ],
    },
    {
      heading: 'Governing law',
      paragraphs: [`${OWNER_TODO}: governing law and jurisdiction, once reviewed.`],
    },
    {
      heading: 'Changes',
      paragraphs: ['These terms may be updated. The current version is always on this page.'],
    },
  ];
}
