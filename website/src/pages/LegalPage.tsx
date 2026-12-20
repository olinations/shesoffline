import { Container } from '../components/ui/Container';
import { PreviewNote } from '../components/ui/PreviewNote';
import { content } from '../config/content';
import { legalStatus, privacyNotice, websiteTerms, type LegalSection } from '../config/legal';

function Part({ id, title, sections }: { id: string; title: string; sections: LegalSection[] }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-8">
      <h2 id={id} className="text-3xl sm:text-4xl">
        {title}
      </h2>
      {sections.map((section) => (
        <div key={section.heading} className="flex flex-col gap-2">
          <h3 className="text-xl sm:text-2xl">{section.heading}</h3>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-espresso">
              {paragraph}
            </p>
          ))}
        </div>
      ))}
    </section>
  );
}

/** Privacy notice and website terms on one short page, linked from the footer. */
export function LegalPage() {
  return (
    <Container className="py-12 sm:py-20">
      <article className="mx-auto flex max-w-2xl flex-col gap-12">
        <header className="flex flex-col gap-4">
          <h1 className="text-5xl sm:text-6xl">{content.legal.title}</h1>
          {legalStatus.lastUpdated && (
            <p className="text-sm text-taupe-deep">Last updated {legalStatus.lastUpdated}</p>
          )}
          {!legalStatus.reviewed && (
            <PreviewNote>
              awaiting owner review. Set reviewed and lastUpdated in src/config/legal.ts to publish
              this page.
            </PreviewNote>
          )}
        </header>
        <Part id="privacy" title="Privacy" sections={privacyNotice()} />
        <Part id="terms" title="Website terms" sections={websiteTerms()} />
      </article>
    </Container>
  );
}
