import { ArrowUpRight, Mail } from 'lucide-react';
import { track } from '../analytics';
import { Container } from '../components/ui/Container';
import { ExternalLink } from '../components/ui/ExternalLink';
import { PageHeader } from '../components/ui/PageHeader';
import { content } from '../config/content';
import { links } from '../config/links';
import { mailtoHref, safeExternalUrl } from '../lib/links';

export function ContactPage() {
  const email = mailtoHref(links.contactEmail);
  const instagram = safeExternalUrl(links.instagram.url);
  const { contact } = content;

  return (
    <Container className="py-16 sm:py-24">
      <PageHeader eyebrow={contact.eyebrow} title={contact.title} subtitle={contact.body} />
      <div className="mx-auto mt-12 flex max-w-md animate-rise flex-col items-center gap-4 text-center [animation-delay:240ms]">
        {email && (
          <ExternalLink href={email} className="button-primary w-full">
            <Mail aria-hidden="true" strokeWidth={1.25} className="size-4" />
            {contact.emailLabel}
            <span className="sr-only">: {links.contactEmail}</span>
          </ExternalLink>
        )}
        {email && <p className="text-sm text-taupe-deep">{links.contactEmail}</p>}
        {instagram && (
          <ExternalLink
            href={instagram}
            onClick={() => track('instagram_link_click', { link_type: 'contact' })}
            className="button-secondary w-full"
          >
            {contact.instagramLabel}
            <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4" />
          </ExternalLink>
        )}
        {!email && !instagram && (
          <p className="font-display text-xl text-espresso italic">{contact.unavailable}</p>
        )}
      </div>
    </Container>
  );
}
