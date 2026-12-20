/**
 * All on-page copy. Placeholder copy is written in Harmony's voice so the site
 * reads naturally, but every line here is meant to be reviewed and replaced.
 *
 * Never add a legal name, home address, family details, workplace or location.
 */
export const content = {
  home: {
    ctas: {
      exclusive: { title: 'My Private World', subtitle: "A side of me you don't see everywhere." },
      wishlist: { title: 'Spoil Me', subtitle: "A few things I'm dreaming of." },
      gifts: { title: 'Make My Day', subtitle: 'A little love goes a long way.' },
      style: { title: 'Shop My Style', subtitle: 'A little piece of my wardrobe.' },
    },
    /** Shown under the tagline only while none of the three destinations is live. */
    comingSoon: 'More of my world, coming soon.',
  },

  wishlist: {
    eyebrow: 'Wishlist',
    title: 'Spoil me ♡',
    subtitle: 'For those who love making me smile.',
    giftCta: 'Gift this',
    fullListCta: 'See my full wishlist',
    privacyNote: (provider: string) =>
      `Gifts are sent through ${provider}, so my address stays private. Prices are a guide; ${provider} shows the final amount.`,
    footer: 'Always appreciated, never expected.',
  },

  gifts: {
    eyebrow: 'Gifts',
    title: 'Make my day ♡',
    subtitle: 'Sometimes the little things mean the most.',
    sendCta: 'Send a gift',
    customCta: 'Choose your own amount',
    disclosure: (provider: string) =>
      `Gifts are entirely voluntary: nothing, including content, services or contact, is promised in return. Payment happens on ${provider}; this site never sees your card details.`,
  },

  exclusive: {
    eyebrow: 'My private world',
    title: 'Beyond the Feed',
    body: 'A more personal side of me, shared away from the timeline.',
    platformName: 'OnlyFans',
    ageNotice:
      'This link leaves She’s Offline for OnlyFans, a separate platform for adults with its own pricing and terms.',
  },

  style: {
    eyebrow: 'Style',
    title: 'Shop My Style',
    subtitle: 'A little piece of my wardrobe.',
    featuredLabel: 'Featured look',
    productsLabel: 'In this look',
    shopCta: 'Shop',
    shopAllCta: 'Shop the full look',
    disclosure:
      'Some links on this page are affiliate links: if you buy through them, I may earn a small commission at no extra cost to you.',
    affiliateNote: 'Affiliate links',
  },

  legal: {
    title: 'Privacy & terms',
  },

  about: {
    eyebrow: 'About',
    title: 'Hi, I’m Harmony.',
    intro:
      'I believe the most magnetic thing a woman can wear is her own energy. Everything else is just styling.',
    sections: [
      {
        heading: 'Radiate, don’t chase',
        body: 'I stopped chasing a long time ago: approval, trends, people who weren’t sure. What’s meant for me finds me when I’m busy being exactly who I am.',
      },
      {
        heading: 'Confidence is a practice',
        body: 'Some days it’s red lipstick and heels. Some days it’s a slow morning, no phone, good coffee. Both count.',
      },
      {
        heading: 'Style, softly',
        body: 'Silk, gold, warm neutrals, a really good fragrance. I love fashion that feels like a secret you’re keeping with yourself.',
      },
      {
        heading: 'Good energy only',
        body: 'This space is for kindness, compliments and people who leave things a little brighter than they found them.',
      },
    ],
  },

  notFound: {
    eyebrow: '404',
    title: 'This page is offline.',
    body: 'It may have moved, or never existed. Let’s get you back somewhere lovely.',
    cta: 'Back to the beginning',
  },

  error: {
    title: 'Something went quiet.',
    body: 'This page couldn’t load. Please try again in a moment.',
    cta: 'Back to the beginning',
  },
};
