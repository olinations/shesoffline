import { Container } from '../components/ui/Container';
import { legalStatus, privacyPolicy, termsOfUse, type LegalSection } from '../config/legal';

function LegalDocument({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <Container className="py-16 sm:py-24">
      <article className="mx-auto max-w-2xl">
        <p className="eyebrow text-taupe-deep">Legal</p>
        <h1 className="mt-4 text-5xl sm:text-6xl">{title}</h1>

        {legalStatus.draft ? (
          <p role="note" className="mt-8 border border-gold/60 bg-champagne/30 px-5 py-4 text-sm">
            <strong className="font-medium">
              Draft: requires owner review before publication.
            </strong>{' '}
            This template reflects how the site currently works but is not legal advice. Items
            marked [Owner to complete] must be filled in.
          </p>
        ) : (
          legalStatus.lastUpdated && (
            <p className="mt-6 text-sm text-taupe-deep">Last updated {legalStatus.lastUpdated}</p>
          )
        )}

        <div className="mt-12 flex flex-col gap-10">
          {sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="text-2xl sm:text-3xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-espresso">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </Container>
  );
}

export function PrivacyPage() {
  return <LegalDocument title="Privacy policy" sections={privacyPolicy()} />;
}

export function TermsPage() {
  return <LegalDocument title="Terms of use" sections={termsOfUse()} />;
}
